param(
    [Parameter(Mandatory)]
    [ValidateSet('Notes', 'Files', 'Practice')]
    [string]$Kind,
    [switch]$PlanOnly,
    [switch]$Publish
)
$ErrorActionPreference = 'Stop'
$root = Split-Path $PSScriptRoot -Parent
$stage = Join-Path $PSScriptRoot '.migration'
$origin = 'https://knovatrix-content.yutze0314.workers.dev'
function Write-JsonFile($file, $value) {
    $temp = $file + '.tmp'
    [IO.File]::WriteAllText($temp, ($value | ConvertTo-Json -Depth 20 -Compress), [Text.UTF8Encoding]::new($false))
    Move-Item -LiteralPath $temp -Destination $file -Force
}
function Invoke-ContentRequest($uri, $method, $body = $null, [switch]$Anonymous) {
    for ($attempt = 0; $attempt -lt 6; $attempt++) {
        $args = @{ Uri = $uri; Method = $method; Headers = $headers; SkipHttpErrorCheck = $true }
        if ($Anonymous) { $args.Headers = @{} }
        if ($null -ne $body) { $args.Body = $body; $args.ContentType = 'application/octet-stream' }
        $response = Invoke-WebRequest @args
        if ($response.StatusCode -eq 404 -and $method -eq 'GET' -and $attempt -lt 5) {
            Start-Sleep -Seconds ([Math]::Min(40, 5 * [Math]::Pow(2, $attempt)))
            continue
        }
        if ($response.StatusCode -ne 429) {
            if ($response.StatusCode -lt 200 -or $response.StatusCode -ge 300) {
                throw "Cloudflare request failed with HTTP $($response.StatusCode)."
            }
            return $response
        }
        if ($attempt -lt 5) { Start-Sleep -Seconds 65 }
    }
    throw 'Rate limit persisted. Resume this command later.'
}
function Get-BytesHash([byte[]]$bytes) {
    [Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($bytes)).ToLowerInvariant()
}
$checkpointFile = Join-Path $stage ("uploaded-" + $Kind.ToLowerInvariant() + '.json')
$checkpoint = @{}
if (Test-Path -LiteralPath $checkpointFile) {
    $saved = Get-Content -Raw -Encoding UTF8 $checkpointFile | ConvertFrom-Json -AsHashtable
    foreach ($key in $saved.Keys) { $checkpoint[$key] = $saved[$key] }
}
$mapping = @{}
$practiceMapping = @{ chunks = @{}; images = @{} }
if ($Kind -eq 'Notes') {
    $plan = Get-Content -Raw -Encoding UTF8 (Join-Path $stage 'plan.json') | ConvertFrom-Json -AsHashtable
    $jobs = @(foreach ($hash in $plan.hashes) {
        @{ hash = $hash; file = Join-Path $stage ("notes/$hash.json"); name = "$hash.json"; category = '學習重點' }
    })
} elseif ($Kind -eq 'Practice') {
    $practiceStage = Join-Path $stage 'practice'
    $plan = Get-Content -Raw -Encoding UTF8 (Join-Path $practiceStage 'plan.json') | ConvertFrom-Json -AsHashtable
    $jobs = @(foreach ($chunk in $plan.chunks) {
        @{ hash = $chunk.hash; file = Join-Path $practiceStage $chunk.file
           name = "$($chunk.hash).json"; category = '題目'; group = 'chunks'; key = $chunk.hash }
    }; foreach ($image in $plan.images) {
        if ($image.path -notmatch '^assets/[a-zA-Z0-9/.-]+$' -or $image.path.Contains('..')) { throw 'Invalid image path.' }
        @{ hash = $image.hash; file = Join-Path (Join-Path $root 'practice-site') $image.path
           name = [IO.Path]::GetFileName($image.path); category = '題目'; group = 'images'; key = $image.path }
    })
} else {
    $plan = Get-Content -Raw -Encoding UTF8 (Join-Path $stage 'file-plan.json') | ConvertFrom-Json -AsHashtable
    $jobs = @(foreach ($entry in $plan.files) {
        if ($entry.approved -ne $true) { continue }
        if (-not $entry.uploadable -or $entry.path -notmatch '^files/[^\\]+$') { throw 'Invalid approved file entry.' }
        $full = [IO.Path]::GetFullPath((Join-Path $root $entry.path))
        $prefix = [IO.Path]::GetFullPath((Join-Path $root 'files')) + [IO.Path]::DirectorySeparatorChar
        if (-not $full.StartsWith($prefix, [StringComparison]::OrdinalIgnoreCase)) { throw 'Path outside files directory.' }
        @{ hash = $entry.sha256; file = $full; name = [IO.Path]::GetFileName($full)
           category = $entry.category; relative = $entry.path }
    })
}
if (-not $jobs.Count) { throw 'No approved content to upload.' }
if ($PlanOnly) {
    $total = 0L
    foreach ($job in $jobs) {
        $item = Get-Item -LiteralPath $job.file
        if ($item.Length -le 0 -or $item.Length -gt 20MB) { throw 'File exceeds upload limit.' }
        $total += $item.Length
    }
    Write-Output "Plan only: $($jobs.Count) items, $([Math]::Round($total / 1MB, 1)) MiB. No network requests."
    return
}
$codes = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '.access-codes.dpapi.json') | ConvertFrom-Json
$secure = ConvertTo-SecureString $codes.ADMIN_TOKEN
$pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
try { $token = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer) }
finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer) }
$headers = @{ Authorization = "Bearer $token" }
$done = 0
foreach ($job in $jobs) {
    if ($job.hash -notmatch '^[a-f0-9]{64}$' -or $job.category -notin @('學習重點','題目','詳解','其他') -or $job.name.Length -gt 120) {
        throw 'Invalid upload metadata.'
    }
    $bytes = [IO.File]::ReadAllBytes($job.file)
    if ($bytes.Length -eq 0 -or $bytes.Length -gt 20MB -or (Get-BytesHash $bytes) -ne $job.hash) {
        throw 'A source file changed or exceeds the upload limit. Prepare it again.'
    }
    $id = $checkpoint[$job.hash]
    if (-not $id) {
        $name = [uri]::EscapeDataString($job.name)
        $category = [uri]::EscapeDataString($job.category)
        $visibility = if ($Publish) { 'public' } else { 'private' }
        $response = Invoke-ContentRequest "$origin/admin/files?name=$name&category=$category&visibility=$visibility" 'POST' $bytes
        $id = ($response.Content | ConvertFrom-Json).id
        if ($id -notmatch '^[a-f0-9-]{36}$') { throw 'Invalid upload response. Check the admin list before retrying.' }
        $checkpoint[$job.hash] = $id
        Write-JsonFile $checkpointFile $checkpoint
    }
    $download = Invoke-ContentRequest "$origin/admin/files/$id" 'GET'
    $remoteBytes = $download.RawContentStream.ToArray()
    if ((Get-BytesHash $remoteBytes) -ne $job.hash) { throw 'Remote checksum mismatch. Stop and inspect the upload.' }
    if ($Publish) {
        if ($download.Headers['X-Content-Visibility'] -ne 'public') {
            $null = Invoke-ContentRequest "$origin/admin/files/$id/publish" 'POST'
        }
        $publicDownload = Invoke-ContentRequest "$origin/public/files/$id" 'GET' -Anonymous
        if ((Get-BytesHash ($publicDownload.RawContentStream.ToArray())) -ne $job.hash) {
            throw 'Public checksum mismatch. Stop and inspect the upload.'
        }
    }
    if ($Kind -eq 'Files') { $mapping[$job.relative] = $id }
    if ($Kind -eq 'Practice') { $practiceMapping[$job.group][$job.key] = $id }
    $done++
    Write-Progress -Activity '上傳並驗證教材' -Status "$done / $($jobs.Count)" -PercentComplete (100 * $done / $jobs.Count)
}
if (-not $Publish) {
    Write-Progress -Activity '上傳並驗證教材' -Completed
    Write-Output "Verified $done private items. No public manifest was prepared."
    $token = $null
    $headers = $null
    return
}
if ($Kind -eq 'Notes') {
    foreach ($key in $plan.entries.Keys) {
        $id = $checkpoint[$plan.entries[$key]]
        if (-not $id) { throw 'Missing verified note.' }
        $mapping[$key] = $id
    }
}
if ($Kind -eq 'Practice') {
    Write-JsonFile (Join-Path $stage 'practice-manifest.json') $practiceMapping
} else {
    Write-JsonFile (Join-Path $stage ($Kind.ToLowerInvariant() + '-manifest.json')) $mapping
}
Write-Progress -Activity '上傳並驗證教材' -Completed
Write-Output "Verified $done items. Manifest prepared locally. No website files were replaced."
$token = $null
$headers = $null
