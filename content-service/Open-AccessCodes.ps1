# Open the locally encrypted access codes for the current Windows user.
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
$codes = Get-Content -Raw -Encoding UTF8 (Join-Path $PSScriptRoot '.access-codes.dpapi.json') | ConvertFrom-Json
$form = New-Object System.Windows.Forms.Form
$form.Text = 'Knovatrix 存取碼'
$form.Size = New-Object System.Drawing.Size(510, 210)
$form.StartPosition = 'CenterScreen'
foreach ($item in @(@('ADMIN_TOKEN','管理碼'), @('READER_TOKEN','閱覽碼'))) {
    $key = $item[0]
    $row = if ($key -eq 'ADMIN_TOKEN') { 20 } else { 80 }
    $label = New-Object System.Windows.Forms.Label
    $label.Text = $item[1]
    $label.Location = New-Object System.Drawing.Point(15, $row)
    $label.Size = New-Object System.Drawing.Size(65, 24)
    $secure = ConvertTo-SecureString $codes.$key
    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
    try { $plain = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer) }
    $button = New-Object System.Windows.Forms.Button
    $button.Text = '複製' + $item[1]
    $button.Location = New-Object System.Drawing.Point(85, $row)
    $button.Size = New-Object System.Drawing.Size(115, 30)
    $button.Tag = $plain
    $button.Add_Click({ param($sender, $eventArgs) [System.Windows.Forms.Clipboard]::SetText([string]$sender.Tag) })
    $form.Controls.Add($label)
    $form.Controls.Add($button)
    $plain = $null
}
$note = New-Object System.Windows.Forms.Label
$note.Text = '僅在本機複製。請勿公開管理碼。'
$note.Location = New-Object System.Drawing.Point(15, 135)
$note.Size = New-Object System.Drawing.Size(400, 24)
$form.Controls.Add($note)
[void]$form.ShowDialog()
