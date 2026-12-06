const levels = {
  "elementary-gifted": { name: "國小資優", label: "國小高年級", intro: "用有趣、可操作的問題，建立數學直覺與自然探究能力。", subjects: {
    "數學資優": ["M01 因數倍數與同餘", "M02 分數小數極速計算", "M03 等積變形與圓扇形重疊面積", "M04 行程問題", "M05 雞兔同籠與工程問題", "M06 數列規律與一筆畫", "M07 鴿籠原理與排列組合"],
    "自然資優": ["S01 溶解度與酸鹼定量", "S02 熱傳導與微觀粒子", "S03 光學幾何", "S04 電路串並聯與電磁鐵", "S05 浮力、摩擦力與槓桿力矩", "S06 動植物生理與生態系", "S07 三體運動", "S08 變因控制與科學探究實作"],
    "小學科展與生活探究": ["從生活提問到可驗證的假設", "變因控制與實驗紀錄", "科展海報與口頭發表"] } },
  junior: { name: "國中", label: "七至九年級", intro: "緊扣 108 課綱、會考與校內段考，照進度複習也能跨單元查找。", subjects: {
    "數學": ["國一｜整數、因倍數與代數入門", "國一｜聯立方程、坐標與比例", "國二｜多項式、平方根與因式分解", "國二｜一元二次與數列", "國二｜幾何性質與四邊形", "國三｜相似形、圓與三心", "國三｜二次函數、統計與機率"],
    "生物": ["細胞與生物體層次", "營養、運輸與協調", "恆定性與生殖", "遺傳、演化與生態系"],
    "理化": ["波動、聲音與幾何光學", "熱量與物質微觀結構", "化學反應、氧化還原與酸鹼", "力、壓力與直線運動", "牛頓定律、功與能", "電路、電功率與電磁學"],
    "地球科學": ["固體地球與板塊運動", "大氣與天氣系統", "宇宙與天文"] } },
  "junior-gifted": { name: "國中資優", label: "科學班與競賽銜接", intro: "為科學班、數資班甄選與中學競賽建立跨學年的解題地圖。", subjects: {
    "數學競賽": ["數論篇", "代數篇", "幾何篇", "組合篇", "JHMC 與張許數學"], "物理探究": ["力學建模", "熱學與流體", "波動與光學", "電學與磁學"], "化學探究": ["定量化學", "酸鹼與氧化還原", "未知物分析"], "生物探究": ["顯微觀察與實驗設計", "遺傳與生態資料分析"], "科學班實驗實作": ["實驗安全與基本操作", "未知物系統鑑別", "實驗數據與誤差分析"] } },
  senior: { name: "高中", label: "高一至高三", intro: "整合 108 課綱、學測、分科測驗與校內考試的系統化知識庫。", subjects: {
    "數學": ["高一｜數與式、多項式函數", "高一｜指對數、數列與排列組合", "高二｜三角函數、直線與圓", "高二｜向量、矩陣與條件機率", "高三｜極限、微分與積分", "高三｜二次曲線、隨機變數與複數"],
    "物理": ["必修｜交互作用與近代物理", "選修｜運動學與牛頓定律", "選修｜動量、振動與萬有引力", "選修｜流體、氣體與波動", "選修｜電場、電容與電磁感應", "選修｜相對論與原子模型"],
    "化學": ["必修｜物質構造、鍵結與反應", "選修｜原子軌域與分子間作用力", "選修｜速率、平衡與酸鹼", "選修｜溶度積與電化學", "選修｜有機化學與生物大分子"],
    "生物": ["必修｜細胞構造、膜與能量", "必修｜遺傳與中心法則基礎", "必修｜演化與生物多樣性", "選修 I｜細胞代謝、呼吸與光合", "選修 I｜染色體、中心法則與基因表現", "選修 I｜基因工程、PCR 與生物技術", "選修 II｜生命起源、植物構造與運輸", "選修 II｜植物生殖、生長與激素", "選修 III｜動物消化、循環、呼吸與排泄", "選修 III｜神經、內分泌與防禦免疫", "選修 IV｜演化機制、哈溫平衡與分類", "選修 IV｜族群、群集、生態系與環境"],
    "地球科學": ["必修｜大氣、海洋與天文", "選修｜地質與地球物理", "選修｜大氣與海洋動力", "選修｜恆星演化與宇宙學"] } },
  "senior-gifted": { name: "高中資優", label: "奧林匹亞與專題研究", intro: "匯集學科競賽、五大奧林匹亞、TRML、清華盃、APCS 與專題研究資源。", subjects: {
    "高中數學競賽高階理論": ["先修｜整除、質數與同餘", "先修｜多項式、方程與不等式", "先修｜函數、數列與遞迴", "先修｜三角形、圓與相似", "先修｜排列組合與機率", "進階｜不定方程與數論函數", "進階｜不等式與函數方程", "進階｜幾何變換與軌跡", "進階｜圖論、遞迴與不變量"], "高中自然科學高階特訓": ["物理｜進階力學與能量", "物理｜熱學、流體與氣體", "物理｜波動、光學與電磁", "化學｜定量化學與氣體", "化學｜酸鹼、氧化還原與平衡", "化學｜未知物鑑別", "生物｜顯微、遺傳與生理實驗", "地科｜地質、氣象與天文推理", "跨科｜誤差分析與不確定度"], "數學競賽": ["數論篇", "代數篇", "幾何篇", "組合篇", "TRML 與清華盃"], "物理奧賽": ["進階力學", "電磁學", "熱統計與流體", "波動光學", "近代物理"], "化學奧賽": ["無機與分析化學", "物理化學", "有機化學", "實驗化學"], "生物奧賽": ["細胞與分子生物", "植物與動物生理", "遺傳演化與生態", "實驗與資料判讀"], "地科奧賽": ["地質與地球物理", "氣象與海洋", "天文與行星科學"], "資訊與 APCS": ["程式設計基礎", "資料結構與演算法", "APCS 實作題型"] } }
};

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const catalogLevels = window.curriculumLevels || levels;
const practiceSiteUrl = "https://ryan112243.github.io/Knovatrix-Practice/";
const annualArchivePages = {
  junior: { base: "https://ryan112243.github.io/Knovatrix/exam-archives/junior-high-cap/", label: "會考歷屆" },
  senior: { base: "https://ryan112243.github.io/Knovatrix/exam-archives/gsat-ast/", label: "學測／分科歷屆", external: { title: "學測模擬考題｜CYVS 外部資源", url: "https://www.cyvs.cy.edu.tw/ischool/public/resource_view/show.php?view=1&aid=996", detail: "由學校網站提供的學測模擬考題外部資源；不代表正式學測歷屆試題。" } }
};

function annualArchivePageLinks(levelId, topic) {
  const archive = annualArchivePages[levelId];
  if (!archive) return "";
  const year = String(topic || "").match(/\d{2,3}/)?.[0];
  const yearLink = year ? `<a class="button" href="${archive.base}${year}/">${year} 學年度總頁</a>` : "";
  const external = archive.external ? `<div class="public-resource-grid annual-external-grid"><a class="public-resource-card" href="${archive.external.url}" target="_blank" rel="noopener noreferrer"><span class="resource-badge index">外部資源</span><b>${archive.external.title}</b><p>${archive.external.detail}</p><small>前往學校原始頁面 ↗</small></a></div>` : "";
  return `<div class="tab-panel archive-index-links"><div class="rights-banner"><b>獨立年度索引</b><p>歷屆總頁與每個學年度都有可由搜尋引擎直接建立索引的英文網址。</p></div><div class="button-row"><a class="button secondary" href="${archive.base}">${archive.label}總頁</a>${yearLink}</div>${external}</div>`;
}

function practiceLinkPanel(levelId, subject, topic) {
  const level = catalogLevels[levelId]?.name || "";
  const params = new URLSearchParams({ level, subject, deck: topic });
  const href = `${practiceSiteUrl}#/setup/options?${params.toString()}`;
  return `<div class="tab-panel practice-link-panel"><div class="practice-link-copy"><span class="resource-badge official">線上刷題</span><h4>${topic}</h4><p>此單元已提供選擇題與填充題，可直接建立練習任務並自動核對答案。</p></div><a class="button" href="${href}" target="_blank" rel="noopener noreferrer">前往刷題站 →</a></div>`;
}

function hasPracticeBank(levelId, subject) {
  const supported = {
    "elementary-gifted": ["數學", "自然科學"],
    junior: ["數學", "生物", "理化", "地球科學"],
    senior: ["數學", "物理", "化學", "生物", "地球科學"],
    "junior-gifted": ["資優數學主題", "資優自然主題"],
    "senior-gifted": ["高中數學競賽高階理論", "高中自然科學高階特訓", "數學競賽", "物理奧賽", "化學奧賽", "生物奧賽", "地科奧賽", "資訊與 APCS"]
  };
  return supported[levelId]?.includes(subject) || false;
}

function subjectDisplayName(levelId, subject) {
  return levelId === "junior-gifted" ? subject.replace(/主題$/, "") : subject;
}

const forms = [
  { icon: "🐞", title: "回報試題／詳解勘誤", desc: "告訴我們題目、答案或詳解哪裡需要修正。", fields: ["學制與科目", "單元或題號", "錯誤說明", "截圖（選填）"] },
  { icon: "📝", title: "投稿我的神人筆記", desc: "分享你的 PDF、圖片筆記或公開筆記連結。", fields: ["適用學制與單元", "筆記檔案", "筆記連結（選填）", "備註（選填）"] },
  { icon: "💡", title: "補充特殊試題／科展", desc: "補上值得保存的特殊題目、資料或科展素材。", fields: ["年份與來源", "建議掛載單元", "資料檔案", "補充說明（選填）"] }
];

const formLinks = [
  "https://docs.google.com/forms/d/e/1FAIpQLSd3tSgs-UOBCmCeDjEiwtPIJW_z_ffC_lC8ubinkDvxo5G0Gw/viewform",
  "https://docs.google.com/forms/d/e/1FAIpQLSfJ72S7NDm8KJxnoAM4pqgYIbTATcXnDHYHipbfa5XbyVE_gQ/viewform",
  "https://docs.google.com/forms/d/e/1FAIpQLScMXNeKfxpfMi9aDKnCZy_sJvYCKOfP1WnUgJV0MWV8uGP4zA/viewform"
];

function readMathGroup(input, start) {
  if (input[start] !== "{") return null;
  let depth = 0;
  for (let index = start; index < input.length; index += 1) {
    if (input[index] === "{") depth += 1;
    if (input[index] === "}") {
      depth -= 1;
      if (!depth) return { value: input.slice(start + 1, index), end: index + 1 };
    }
  }
  return null;
}

function renderMathFractions(input) {
  let output = "";
  let cursor = 0;
  while (cursor < input.length) {
    const marker = input.indexOf("\\frac{", cursor);
    if (marker < 0) return output + input.slice(cursor);
    const numerator = readMathGroup(input, marker + 5);
    const denominator = numerator ? readMathGroup(input, numerator.end) : null;
    if (!numerator || !denominator) {
      output += input.slice(cursor, marker + 5);
      cursor = marker + 5;
      continue;
    }
    output += input.slice(cursor, marker) + `<span class="math-fraction"><span>${renderMathFractions(numerator.value)}</span><span>${renderMathFractions(denominator.value)}</span></span>`;
    cursor = denominator.end;
  }
  return output;
}

function renderMathRoots(input) {
  let output = "";
  let cursor = 0;
  while (cursor < input.length) {
    const marker = input.indexOf("\\sqrt{", cursor);
    if (marker < 0) return output + input.slice(cursor);
    const group = readMathGroup(input, marker + 5);
    if (!group) {
      output += input.slice(cursor, marker + 5);
      cursor = marker + 5;
      continue;
    }
    output += input.slice(cursor, marker) + `<span class="math-root"><span class="math-root-sign">√</span><span class="math-radicand">${renderMathRoots(renderMathFractions(group.value))}</span></span>`;
    cursor = group.end;
  }
  return output;
}

function renderUnicodeMathRoots(input) {
  let output = "";
  let cursor = 0;
  while (cursor < input.length) {
    const marker = input.indexOf("√", cursor);
    if (marker < 0) return output + input.slice(cursor);
    const end = readMathAtomRight(input, marker);
    if (end <= marker + 1) {
      output += input.slice(cursor, marker + 1);
      cursor = marker + 1;
      continue;
    }
    const grouped = input[marker + 1] === "(" || input[marker + 1] === "[";
    const radicand = input.slice(marker + (grouped ? 2 : 1), end - (grouped ? 1 : 0));
    output += input.slice(cursor, marker)
      + `<span class="math-root"><span class="math-root-sign">√</span><span class="math-radicand">${renderUnicodeMathRoots(radicand)}</span></span>`;
    cursor = end;
  }
  return output;
}

function renderMathOverlines(input) {
  let output = "";
  let cursor = 0;
  while (cursor < input.length) {
    const marker = input.indexOf("\\overline{", cursor);
    if (marker < 0) return output + input.slice(cursor);
    const group = readMathGroup(input, marker + 9);
    if (!group) {
      output += input.slice(cursor, marker + 9);
      cursor = marker + 9;
      continue;
    }
    output += input.slice(cursor, marker) + `<span class="overline">${renderMathFractions(group.value)}</span>`;
    cursor = group.end;
  }
  return output;
}
function matchingMathGroupStart(input, end) {
  const close = input[end - 1];
  const open = close === ")" ? "(" : close === "]" ? "[" : null;
  if (!open) return -1;
  let depth = 0;
  for (let index = end - 1; index >= 0; index -= 1) {
    if (input[index] === close) depth += 1;
    else if (input[index] === open && --depth === 0) return index;
  }
  return -1;
}

function readMathAtomLeft(input, end) {
  while (end > 0 && /\s/.test(input[end - 1])) end -= 1;
  let start = end;
  const groupStart = matchingMathGroupStart(input, end);
  if (groupStart >= 0) return groupStart;
  for (const tag of ["sup", "sub"]) {
    const closing = `</${tag}>`;
    if (input.slice(Math.max(0, end - closing.length), end) === closing) {
      const openingAt = input.lastIndexOf(`<${tag}>`, end - closing.length);
      if (openingAt >= 0) start = openingAt;
      break;
    }
  }
  if (input[start - 1] === "}") {
    let depth = 0;
    let braceStart = -1;
    for (let index = start - 1; index >= 0; index -= 1) {
      if (input[index] === "}") depth += 1;
      else if (input[index] === "{" && --depth === 0) {
        braceStart = index;
        break;
      }
    }
    if (braceStart > 0 && /[_^]/.test(input[braceStart - 1])) start = braceStart - 1;
  } else if (/[A-Za-z0-9]/.test(input[start - 1] || "") && /[_^]/.test(input[start - 2] || "")) {
    start -= 1;
  }
  while (start > 0 && /[\p{L}\p{N}πμΔΓΩ∂°.]/u.test(input[start - 1])) start -= 1;
  let foundAccent = true;
  while (foundAccent) {
    foundAccent = false;
    for (const tag of ["sup", "sub"]) {
      const closing = `</${tag}>`;
      if (input.slice(Math.max(0, start - closing.length), start) === closing) {
        const openingAt = input.lastIndexOf(`<${tag}>`, start - closing.length);
        if (openingAt >= 0) {
          start = openingAt;
          while (start > 0 && /[\p{L}\p{N}πμΔΓΩ∂.]/u.test(input[start - 1])) start -= 1;
          foundAccent = true;
        }
        break;
      }
    }
  }
  if (start > 0 && /[_^]/.test(input[start - 1])) {
    start -= 1;
    while (start > 0 && /[\p{L}\p{N}πμΔΓΩ.]/u.test(input[start - 1])) start -= 1;
  }
  return start === end ? -1 : start;
}

function readMathAtomRight(input, start) {
  let end = start;
  if (input.slice(start, start + 6) === "\\sqrt{") {
    const root = readMathGroup(input, start + 5);
    if (root) return root.end;
  }
  if (input[start] === "√") {
    end += 1;
    if (input[end] === "(" || input[end] === "[") {
      const rootEnd = readMathAtomRight(input, end);
      if (rootEnd > end) end = rootEnd;
    } else {
      const numericRadicand = /\d/.test(input[end] || "");
      const radicandPattern = numericRadicand ? /[\d.]/ : /[\p{L}πμΔΓΩ∂]/u;
      while (end < input.length && radicandPattern.test(input[end])) end += 1;
    }
    return end;
  }
  const open = input[start];
  const close = open === "(" ? ")" : open === "[" ? "]" : null;
  if (close) {
    let depth = 0;
    for (; end < input.length; end += 1) {
      if (input[end] === open) depth += 1;
      else if (input[end] === close && --depth === 0) return end + 1;
    }
    return -1;
  }
  while (end < input.length && /[\p{L}\p{N}πμΔΓΩ∂°.]/u.test(input[end])) end += 1;
  if (end === start) return -1;
  for (const tag of ["sup", "sub"]) {
    const opening = `<${tag}>`;
    if (input.slice(end, end + opening.length) === opening) {
      const closingAt = input.indexOf(`</${tag}>`, end + opening.length);
      if (closingAt >= 0) end = closingAt + tag.length + 3;
    }
  }
  while (input[end] === "_" || input[end] === "^") {
    if (input[end + 1] === "{") {
      const group = readMathGroup(input, end + 1);
      if (!group) break;
      end = group.end;
    } else if (input[end + 1]) end += 2;
    else break;
  }
  return end;
}

function renderInlineSlashFractions(input) {
  let output = "";
  let cursor = 0;
  while (cursor < input.length) {
    let slash = input.indexOf("/", cursor);
    while (slash >= 0 && input[slash - 1] === "<") slash = input.indexOf("/", slash + 1);
    const division = input.indexOf("÷", cursor);
    const operator = slash < 0 ? division : division < 0 ? slash : Math.min(slash, division);
    if (operator < 0) return output + input.slice(cursor);
    const operatorLength = input[operator] === "÷" ? 1 : 1;
    const numeratorStart = readMathAtomLeft(input, operator);
    let denominatorStart = operator + operatorLength;
    while (/\s/.test(input[denominatorStart] || "")) denominatorStart += 1;
    const denominatorEnd = readMathAtomRight(input, denominatorStart);
    if (numeratorStart < cursor || numeratorStart < 0 || denominatorEnd < 0) {
      output += input.slice(cursor, operator + operatorLength);
      cursor = operator + operatorLength;
      continue;
    }
    const numerator = input.slice(numeratorStart, operator).trim();
    let numeratorMarkup = renderInlineSlashFractions(numerator);
    let denominatorMarkup = renderInlineSlashFractions(input.slice(denominatorStart, denominatorEnd).trim());
    let consumedEnd = denominatorEnd;
    while (input[consumedEnd] === "/") {
      let nextStart = consumedEnd + 1;
      while (/\s/.test(input[nextStart] || "")) nextStart += 1;
      const nextEnd = readMathAtomRight(input, nextStart);
      if (nextEnd < 0) break;
      numeratorMarkup = `<span class="math-fraction"><span>${numeratorMarkup}</span><span>${denominatorMarkup}</span></span>`;
      denominatorMarkup = renderInlineSlashFractions(input.slice(nextStart, nextEnd).trim());
      consumedEnd = nextEnd;
    }
    output += input.slice(cursor, numeratorStart)
      + `<span class="math-fraction"><span>${numeratorMarkup}</span><span>${denominatorMarkup}</span></span>`;
    cursor = consumedEnd;
  }
  return output;
}

function renderMathMatrices(input) {
  return input.replace(/\\begin\{(bmatrix|pmatrix|vmatrix|Vmatrix|matrix)\}([\s\S]*?)\\end\{\1\}/g, (_, environment, body) => {
    const rows = body.split(/\\\\/).map(row => row.split(/&(?:amp;)?/));
    const columns = Math.max(...rows.map(row => row.length));
    const cells = rows.flatMap(row => Array.from({ length: columns }, (_, index) => `<span>${formatLearningMath(row[index] || "", true)}</span>`));
    return `<span class="math-matrix math-matrix-${environment}" style="--matrix-columns:${columns}" role="img" aria-label="${rows.length} 乘 ${columns} 矩陣">${cells.join("")}</span>`;
  });
}

function formatLearningMath(value, insideMatrix = false) {
  const commands = {
    rightleftharpoons: "⇌", leftrightarrow: "↔", rightarrow: "→", leftarrow: "←", implies: "⇒",
    approx: "≈", propto: "∝", leq: "≤", geq: "≥", neq: "≠", times: " × ", div: " ÷ ",
    cdot: "·", pm: "±", mp: "∓", circ: "°", deg: "°", sim: "∼", infty: "∞", pi: "π",
    alpha: "α", beta: "β", gamma: "γ", delta: "δ", Delta: "Δ", Gamma: "Γ", theta: "θ",
    Theta: "Θ", lambda: "λ", mu: "μ", rho: "ρ", sigma: "σ", omega: "ω", phi: "φ", Phi: "Φ",
    eta: "η", kappa: "κ", tau: "τ", nu: "ν", xi: "ξ", zeta: "ζ", sum: "Σ", Sigma: "Σ", prod: "Π", Pi: "Π", int: "∫", oint: "∮", cap: "∩", cup: "∪", perp: "⊥", parallel: "∥", angle: "∠", triangle: "△", varepsilon: "ε", epsilon: "ε", hbar: "ℏ", in: "∈", ll: "≪", odot: "⊙", sin: "sin", cos: "cos", tan: "tan", log: "log", ln: "ln", lim: "lim", dots: "…", ldots: "…", to: "→", iff: "⇔", searrow: "↘", nearrow: "↗"
  };
  let output = String(value ?? "").replace(/\$([^$]+)\$/g, "$1").replace(/\$/g, "");
  if (!insideMatrix) output = renderMathMatrices(output);
  output = renderInlineSlashFractions(output);
  output = output.replace(/\\(?:text|mathrm|operatorname|mathcal|mathbb|mathbf|mathit)\{([^{}]*)\}/g, "$1");
  output = renderMathOverlines(renderMathRoots(renderMathFractions(renderUnicodeMathRoots(output))));
  output = output.replace(/\\vec{([^{}]+)}/g, '<span class="math-vector">$1</span>');
  output = output.replace(/\\(?:vert|lvert|rvert|mid)\b/g, "|").replace(/\\(?:Vert|lVert|rVert)\b/g, "‖").replace(/\{\s*\}/g, "");
  output = output
    .replace(/\\xrightarrow{([^{}]+)}/g, '<span class="math-arrow">→<small>$1</small></span>')
    .replace(/\\xrightleftharpoons{([^{}]+)}/g, '<span class="math-arrow">⇌<small>$1</small></span>');
  output = output.replace(/\\(quad|qquad)/g, "　").replace(/\\[,;:!]/g, " ");
  output = output.replace(/\\(xrightleftharpoons|rightleftharpoons|leftrightarrow|xrightarrow|rightarrow|leftarrow|implies|iff|approx|propto|leq|geq|le|ge|neq|times|div|cdot|pm|mp|circ|deg|sim|infty|pi|Pi|alpha|beta|gamma|delta|Delta|Gamma|theta|Theta|lambda|mu|rho|sigma|omega|phi|Phi|eta|kappa|tau|nu|xi|zeta|sum|Sigma|prod|int|oint|cap|cup|perp|parallel|angle|triangle|varepsilon|epsilon|hbar|in|ll|odot|sin|cos|tan|log|ln|lim|dots|ldots|to|searrow|nearrow)/g, (_, name) => commands[name] ?? (name === "le" ? "≤" : name === "ge" ? "≥" : name.startsWith("xrightarrow") ? "→" : name.startsWith("xright") ? "⇌" : ""));
  output = renderInlineSlashFractions(output);
  output = output.replace(/\\(?:left|right|begin|end)/g, "");
  output = output.replace(/\\%/g, "%").replace(/\\,/g, " ");
  output = output.replace(/\^\{([^{}]+)\}/g, "<sup>$1</sup>").replace(/\^([A-Za-z0-9+\-])/g, "<sup>$1</sup>");
  return output.replace(/_\{([^{}]+)\}/g, "<sub>$1</sub>").replace(/_([A-Za-z0-9+\-])/g, "<sub>$1</sub>");
}
const main = document.querySelector("main");
const nav = document.querySelector(".main-nav");
const menuButton = document.querySelector(".menu-button");
document.querySelector("#year").textContent = new Date().getFullYear();

function homePage() {
  return `<section class="hero"><div class="wrap hero-copy reveal"><p class="eyebrow">依單元整理的學習資源</p><h1>把知識整理成<br><span>可以走的路。</span></h1><p class="lead">從國小資優到高中奧賽，將精選題庫、重點實驗、圖解詳解與影音課程，放進一張清晰的學習矩陣。</p><div class="button-row"><a class="button" href="#/learn/junior">開始探索題庫 <span>→</span></a><a class="button secondary" href="#/contribute">一起共創</a></div><div class="proof-strip"><div class="proof-item"><b>5 大學習入口</b><small>常規課綱 × 資優競賽</small></div><div class="proof-item"><b>3 種學習資源</b><small>重點、題庫、影音詳解</small></div><div class="proof-item"><b>完全匿名共創</b><small>勘誤與投稿</small></div></div></div></section>
  <section class="section dark-section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">Learning paths</p><h2>找到你的學習目標</h2></div><p>依目前階段進入，再用課綱順序或單元主題自由切換。每一份資源都回到清楚、可查找的知識位置。</p></div><div class="level-grid">${Object.entries(catalogLevels).map(([id, x], i) => `<a class="level-card" href="#/learn/${id}"><span class="num">0${i + 1}</span><h3>${x.name}</h3><p>${x.label}</p><span>↗</span></a>`).join("")}</div></div></section>
  <section class="section"><div class="wrap"><div class="section-head"><div><p class="eyebrow">Three-part learning</p><h2>一個單元，學習三部曲</h2></div></div><div class="feature-grid"><article class="feature-card"><span class="icon">📖</span><h3>學習重點</h3><p>公式定理、學長姐心法與課內必修實驗，整理成可快速複習的脈絡。</p></article><article class="feature-card"><span class="icon">📥</span><h3>試題</h3><p>升學考試、特招與競賽考古題，依單元歸檔並提供乾淨版 PDF。</p></article><article class="feature-card"><span class="icon">💡</span><h3>解題</h3><p>可摺疊文字詳解與手寫圖解，想看提示或完整推導都可以。</p></article></div></div></section>
  `;
}

let learningState = { index: true, subject: null, topic: null, tab: "notes", order: "curriculum", sidebarOpen: false, giftedCity: null, giftedSchool: null, scienceLabSchool: null, _routeLevel: null };

const subjectsWithSolutions = new Set([
  "\u79d1\u5b78\u73ed\u7504\u9078\u8003\u53e4\u984c",
  "\u6578\u7406\u8cc7\u512a\u73ed\u7504\u9078"
]);

const subjectsWithoutLearningNotes = {
  "senior-gifted": new Set([
    "科學班聯合學科資格考",
    "數學奧林匹亞 TMO／IMO、APMO、EGMO",
    "TRML 高中數學競賽",
    "清華盃高中化學科能力競賽",
    "AMC 10／12 與 AIME",
    "學科能力競賽｜數學",
    "物理奧林匹亞",
    "化學奧林匹亞",
    "生物奧林匹亞",
    "地球科學奧林匹亞",
    "資訊奧林匹亞 TOI／IOI",
    "APCS 大學程式設計先修檢測",
    "學科能力競賽｜物理",
    "學科能力競賽｜化學",
    "學科能力競賽｜生物",
    "學科能力競賽｜地球科學",
    "學科能力競賽｜資訊",
    "IYPT 物理辯論",
  ]),
  "junior-gifted": new Set([
    "科學班甄選考古題",
    "數理資優班甄選",
    "TRML 國中數學競賽（原 JHMC）",
    "張進通許世賢國中數學能力競試",
    "AMC 8／AMC 10",
    "IJSO 國際國中科學奧林匹亞",
    "科展與科學探究競賽"
  ]),
  junior: new Set(["會考歷屆"]),
  senior: new Set(["學測／分科歷屆"])
};

function learningIndexPanel(id, subjectNames) {
  const level = catalogLevels[id];
  const cards = subjectNames.map((subject, index) => {
    const data = level.subjects[subject];
    const topics = Array.isArray(data) ? data : (data.curriculum || data.topic || []);
    const preview = topics.slice(0, 3).join(" · ");
    return '<button class="subject-index-card" type="button" data-index-subject="' + subject + '"><span class="index-card-number">' + String(index + 1).padStart(2, "0") + '</span><h3>' + subjectDisplayName(id, subject) + '</h3><p>' + topics.length + ' 個學習單元</p><small>' + (preview || "點選進入內容") + '</small><span class="index-card-arrow" aria-hidden="true">→</span></button>';
  }).join("");
  return '<div class="tab-panel index-panel"><div class="index-intro"><span class="unit-meta">' + level.name + ' · 學科與專題</span><h3>選擇學科與專題</h3><p>先從分類開始，再進入對應的學習重點、試題或歷屆資料。</p></div><div class="subject-index-grid">' + cards + '</div></div>';
}

function learnPage(id) {
  const level = catalogLevels[id];
  if (!level) return notFound();
  const subjectNames = Object.keys(level.subjects);
  const examArchiveLabel = id === "junior"
    ? "｜會考歷屆"
    : id === "senior"
      ? "｜學測／分科歷屆"
      : "";
  const showLearningIndex = learningState.index === true && !learningState.subject;
  const pageTitle = showLearningIndex ? level.name : `${level.name}${examArchiveLabel}`;
  if (!showLearningIndex && (!learningState.subject || !level.subjects[learningState.subject])) learningState.subject = subjectNames[0];
  if (showLearningIndex) {
    return '<section class="page-hero"><div class="wrap reveal"><div class="breadcrumbs"><a href="#/">首頁</a>　/　' + level.name + '</div><h1>' + pageTitle + '</h1></div></section><div class="wrap learning-shell"><aside class="sidebar" aria-label="學科與專題"><div class="sidebar-heading"><p class="sidebar-label">學科與專題</p><button class="collapse-sidebar" type="button" data-collapse-sidebar>全部收合</button></div>' + subjectSidebar(subjectNames, id, []) + '</aside><section class="learning-main"><div class="learning-toolbar"><h2>學科與專題</h2></div><article class="unit-card">' + learningIndexPanel(id, subjectNames) + '</article></section></div>';
  }
  const isGiftedMathSelection = id === "junior-gifted" && learningState.subject === "數理資優班甄選";
  const isScienceLabSelection = id === "junior-gifted" && learningState.subject === "科學班甄選考古題";
  const subjectData = level.subjects[learningState.subject];
  const topics = Array.isArray(subjectData)
    ? [...subjectData]
    : [...(subjectData[learningState.order] || subjectData.curriculum)];
  const proofLibraryTopic = (id === "junior" && learningState.subject === "數學")
    || (id === "junior-gifted" && learningState.subject === "資優數學主題")
    ? "證明與公式"
    : "";
  const seniorProofTopic = id === "senior"
    ? ({ "數學": "證明", "物理": "證明", "化學": "證明" }[learningState.subject] || "")
    : "";
  const seniorFormulaTopic = id === "senior" && ["數學", "物理", "化學"].includes(learningState.subject)
    ? "公式表"
    : "";
  const scienceFormulaTopic = (id === "junior" && learningState.subject === "理化")
    || (id === "junior-gifted" && learningState.subject === "資優自然主題")
    ? "公式表"
    : "";
  if (proofLibraryTopic && !topics.includes(proofLibraryTopic)) topics.unshift(proofLibraryTopic);
  if (seniorProofTopic && !topics.includes(seniorProofTopic)) topics.unshift(seniorProofTopic);
  if (seniorFormulaTopic && !topics.includes(seniorFormulaTopic)) topics.unshift(seniorFormulaTopic);
  if (scienceFormulaTopic && !topics.includes(scienceFormulaTopic)) topics.unshift(scienceFormulaTopic);
  const giftedSelection = isGiftedMathSelection ? giftedMathSelectionState() : null;
  if (isGiftedMathSelection) {
    if (learningState.giftedCity && !giftedSelection.cities.includes(learningState.giftedCity)) learningState.giftedCity = "";
    if (!learningState.giftedSchool || !giftedSelection.schools.some(item => item.name === learningState.giftedSchool)) learningState.giftedSchool = "";
    learningState.topic = learningState.giftedSchool ? learningState.giftedCity + "｜" + learningState.giftedSchool : (learningState.giftedCity || "選擇縣市");
  } else if (isScienceLabSelection) {
    const schoolNames = Object.keys(window.scienceClassExamCatalog || {});
    if (!schoolNames.includes(learningState.scienceLabSchool)) learningState.scienceLabSchool = "";
    learningState.topic = learningState.scienceLabSchool || "選擇學校";
  } else if (id === "senior" && learningState.subject === "數學" && learningState.topic === "證明與公式") {
    learningState.topic = "證明";
  } else if (!learningState.topic || !topics.includes(learningState.topic)) learningState.topic = topics[0];
  const isProofLibrary = Boolean(proofLibraryTopic && learningState.topic === proofLibraryTopic);
  const isSeniorProofLibrary = Boolean(seniorProofTopic && learningState.topic === seniorProofTopic);
  const isSeniorFormulaLibrary = Boolean(seniorFormulaTopic && learningState.topic === seniorFormulaTopic);
  const isScienceFormulaLibrary = Boolean(scienceFormulaTopic && learningState.topic === scienceFormulaTopic);
  if (isProofLibrary || isSeniorProofLibrary || isSeniorFormulaLibrary || isScienceFormulaLibrary) {
    const files = isProofLibrary
      ? juniorMathProofFiles(id === "junior-gifted")
      : isSeniorProofLibrary
        ? seniorProofFiles(learningState.subject)
        : isSeniorFormulaLibrary
          ? seniorFormulaFiles(learningState.subject)
          : juniorScienceFormulaFiles();
    const heading = isProofLibrary
      ? proofLibraryTopic
      : isSeniorProofLibrary
        ? seniorProofTopic
        : isSeniorFormulaLibrary ? seniorFormulaTopic : scienceFormulaTopic;
    const proofRightsNotice = `<div class="rights-banner proof-rights-notice"><p>以下資料均為 Word 檔，點選檔名即可直接下載。證明與公式表由 Knovatrix 親自整理製作；若發現內容有誤或需要補充，歡迎透過「<a href="#/contribute">意見與共創</a>」回報。</p><p>本資料著作權屬 Knovatrix，歡迎作個人複習使用；如需營利使用、轉載或其他用途，請先聯絡取得同意。基於互信原則，檔案不加浮水印，方便大家閱讀；也請尊重著作權，勿未經同意另作他用。</p></div>`;
    return `<section class="page-hero"><div class="wrap reveal"><div class="breadcrumbs"><a href="#/">首頁</a>　/　${level.name}</div><h1>${pageTitle}</h1></div></section><div class="wrap learning-shell"><aside class="sidebar" aria-label="學科與專題"><div class="sidebar-heading"><p class="sidebar-label">學科與專題</p><button class="collapse-sidebar" type="button" data-collapse-sidebar>全部收合</button></div>${subjectSidebar(subjectNames, id, topics)}</aside><section class="learning-main"><div class="learning-toolbar"><h2>${subjectDisplayName(id, learningState.subject)}</h2></div><article class="unit-card"><h3>${heading}</h3>${proofRightsNotice}<div class="proof-resource-grid">${files.map(file => { const folder = file.kind === "senior-proofs" ? "files/senior-math/proofs" : file.kind === "senior-formulas" ? file.folder : `files/junior-math/${file.kind}`; return `<a class="proof-resource-card" href="${folder}/${encodeURIComponent(file.name)}" download>${file.name.replace(/^(?:國中|高中)_/, "").replace(/\.docx$/i, "")}</a>`; }).join("")}</div></article></section></div>`;
  }
  const orderedTopics = topics;
  if (id === "elementary-gifted" && learningState.tab === "solutions") learningState.tab = "notes";
  const isScienceExam = id === "junior-gifted" && learningState.subject === "科學班甄選考古題" && window.scienceClassExamCatalog?.[learningState.topic];
  const isElementaryExhibition = id === "elementary-gifted" && learningState.subject === "小學科展與生活探究";
  const hideLearningNotes = subjectsWithoutLearningNotes[id]?.has(learningState.subject) || false;
  const canUseSolutions = subjectsWithSolutions.has(learningState.subject);
  const isGiftedMathDirectory = isGiftedMathSelection && (!learningState.giftedCity || !learningState.giftedSchool);
  const isScienceLabDirectory = isScienceLabSelection && !learningState.scienceLabSchool;
  if ((hideLearningNotes || isScienceExam) && learningState.tab === "notes") learningState.tab = "files";
  if (!canUseSolutions && learningState.tab === "solutions") learningState.tab = hideLearningNotes || isScienceExam ? "files" : "notes";
  const tabs = isGiftedMathDirectory || isScienceLabDirectory
? { files: isGiftedMathSelection ? (learningState.giftedCity ? "學校選擇" : "縣市選擇") : "學校選擇" }
    : isScienceExam
      ? { files: "一般試題", lab: "實驗實作試題", solutions: "詳解" }
    : isElementaryExhibition
    ? { notes: "探究指南", resources: "科展資源" }
    : id === "elementary-gifted"
      ? { notes: "學習重點", files: "試題" }
    : canUseSolutions && (hideLearningNotes || isScienceExam)
      ? { files: "試題", solutions: "解題" }
      : canUseSolutions
        ? { notes: "學習重點", files: "試題", solutions: "解題" }
        : hideLearningNotes || isScienceExam
          ? { files: "試題" }
          : { notes: "學習重點", files: "試題" };
  if (!Object.hasOwn(tabs, learningState.tab)) learningState.tab = Object.keys(tabs)[0];
  const isScienceQualificationExam = id === "senior-gifted" && learningState.subject === "科學班聯合學科資格考";
  const hasPublicResources = window.getPublicResources?.(id, learningState.subject, learningState.topic);
  const unitDescription = isScienceLabSelection
    ? "先選擇學校，再查看該校已收錄的實驗實作試題；沒有公開檔案的年度會保留標示。"
    : isScienceExam
    ? "整理 100–115 學年度科學班甄選試題；官方檔案與註明來源的補充整理版分別標示。"
    : isScienceQualificationExam
      ? "整理全國科學班聯合學科資格考官方試題與參考答案，涵蓋國文、英文、數學、物理、化學及生物。"
      : hasPublicResources
      ? "已整理官方公開來源與使用狀態；請至「試題」查看原始發布頁面。"
      : "這個單元的內容框架已就位，資料會隨 PDF、筆記與影片逐步補齊。";
  const unitTitle = isGiftedMathSelection && !learningState.giftedCity ? "選擇縣市" : isGiftedMathDirectory ? learningState.giftedCity + "｜選擇學校" : isScienceLabDirectory ? "選擇學校" : learningState.topic;
  return `<section class="page-hero"><div class="wrap reveal"><div class="breadcrumbs"><a href="#/">首頁</a>　/　${level.name}</div><h1>${pageTitle}</h1></div></section><div class="wrap learning-shell"><aside class="sidebar" aria-label="學科與專題"><div class="sidebar-heading"><p class="sidebar-label">學科與專題</p><button class="collapse-sidebar" type="button" data-collapse-sidebar>全部收合</button></div>${subjectSidebar(subjectNames, id, orderedTopics)}</aside><section class="learning-main"><div class="learning-toolbar"><h2>${subjectDisplayName(id, learningState.subject)}</h2></div><article class="unit-card"><span class="unit-meta">${level.name} · ${subjectDisplayName(id, learningState.subject)}</span><h3>${unitTitle}</h3><p>${unitDescription}</p><div class="tabs" role="tablist">${Object.entries(tabs).map(([key, label]) => `<button class="tab ${key === learningState.tab ? "active" : ""}" data-tab="${key}" role="tab" aria-selected="${key === learningState.tab}">${label}</button>`).join("")}</div><div class="learning-tab-content">${tabPanel(learningState.tab, id, learningState.subject, learningState.topic)}</div></article></section></div>`;
}

function isScienceLabFile(file) {
  return /實驗|實作/.test(`${file?.label || ""} ${file?.path || ""} ${file?.url || ""}`);
}

function scienceSchoolYears(school) {
  const years = Array.from({ length: 16 }, (_, index) => 115 - index);
  const fileYears = Object.keys(school?.files || {}).map(Number);
  for (const year of [98, 99]) {
    if (fileYears.includes(year)) years.push(year);
  }
  return years.sort((a, b) => b - a);
}

function scienceExamPanel(schoolName, sourceFiles = null) {
  const school = window.scienceClassExamCatalog?.[schoolName];
  if (!school) return "";
  const files = sourceFiles || school.files || {};
  const years = scienceSchoolYears(school);
  const fileHint = Object.keys(files).length ? " PDF 會在新分頁開啟預覽；壓縮檔則直接下載。" : "";
  return `<div class="tab-panel exam-panel"><div class="exam-source"><div><span>${school.city} · ${school.archiveLabel || "科學班歷屆"}</span><b>${schoolName}</b><p>${school.note || ""}${fileHint}</p></div></div><div class="exam-legend"><span><i class="direct"></i>有檔案</span><span><i class="pending"></i>沒有檔案</span></div><div class="year-grid">${years.map(year => {
    const rawFiles = Array.isArray(files[year])
      ? files[year]
      : files[year]
        ? [{ label: "試題", path: files[year] }]
        : [];
    const localFiles = rawFiles.filter(file => sourceFiles
      ? isScienceLabFile(file)
      : !isScienceLabFile(file) && file.type !== "solution");
    if (!localFiles.length) return `<div class="year-card pending" aria-label="${year} 學年度沒有檔案"><b>${year}</b><small>學年度</small><span>沒有檔案</span></div>`;
    if (localFiles.length === 1) {
      const file = localFiles[0];
      const href = file.url || (file.path ? file.path.replace(/\\/g, "/").replace(/\/{2,}/g, "/") : "");
      const isExternal = /^https?:\/\//i.test(href);
      const isPdf = file.type === "pdf" || /\.pdf(?:$|[?#])/i.test(href);
      const linkMode = isExternal || (isPdf && schoolName !== "彰化高中科學班") ? `target="_blank" rel="noopener noreferrer"` : "download";
      const label = file.label?.replace(/^學年度/, "") || (isPdf ? "預覽 PDF" : "下載檔案");
      return `<a class="year-card direct" href="${encodeURI(href)}" ${linkMode}><b>${year}</b><small>學年度</small><span>${label} ${isExternal ? "↗" : isPdf ? "PDF" : "↓"}</span></a>`;
    }
    return `<details class="year-card direct multi-file"><summary><b>${year}</b><small>學年度 · ${localFiles.length} 份檔案</small><span>展開檔案 ↓</span></summary><div class="year-downloads">${localFiles.map(file => {
      const href = file.url || (file.path ? file.path.replace(/\\/g, "/").replace(/\/{2,}/g, "/") : "");
      const isExternal = /^https?:\/\//i.test(href);
      const isPdf = file.type === "pdf" || /\.pdf(?:$|[?#])/i.test(href);
      const linkMode = isExternal || (isPdf && schoolName !== "彰化高中科學班") ? `target="_blank" rel="noopener noreferrer"` : "download";
      const label = file.label?.replace(/^學年度/, "") || (isPdf ? "預覽 PDF" : "下載檔案");
      return `<a href="${encodeURI(href)}" ${linkMode}>${label} ${isExternal ? "↗" : isPdf ? "PDF" : "↓"}</a>`;
    }).join("")}</div></details>`;
  }).join("")}</div>${!sourceFiles ? `<div class="rights-banner science-credit"><b>補題來源與致謝</b><p>部分年度找不到可取得的官方題目，數學試題整理版承蒙「正哥愛數學」的資料幫助補齊。整理版並非學校官方原卷；感謝正哥分享題目資料。</p></div>` : ""}</div>`;
}

function scienceMathSolutionsPanel(schoolName) {
  const school = window.scienceClassExamCatalog?.[schoolName];
  if (!school) return "";
  const years = scienceSchoolYears(school);
  const solutionYears = years.map(year => {
    const files = (school.files?.[year] || []).filter(file => file.type === "solution");
    if (!files.length) return "";
    return `<details class="year-card direct multi-file"><summary><b>${year}</b><small>學年度 · ${files.length} 份詳解</small><span>展開詳解 ↓</span></summary><div class="year-downloads">${files.map(file => {
      const href = file.path?.replace(/\\/g, "/").replace(/\/{2,}/g, "/") || file.url || "";
      const label = file.label || "初試詳解";
      return href ? `<a href="${encodeURI(href)}" download>${label} ↓</a>` : "";
    }).join("")}</div></details>`;
  }).filter(Boolean).join("");
  return solutionYears
    ? `<div class="tab-panel exam-panel"><div class="rights-banner"><b>${schoolName}科學班初試詳解</b><p>以下收錄本站完成的各年度、各科初試詳解 Word 檔，按學年度展開下載。</p></div><div class="year-grid">${solutionYears}</div></div>`
    : `<div class="tab-panel empty-state"><div><span>💡</span><b>${schoolName}初試詳解尚未收錄</b><p>目前尚無已完成的詳解檔案。</p></div></div>`;
}

function scienceLabExamPanel(schoolName) {
  const catalog = window.scienceClassExamCatalog || {};
  const schoolNames = Object.keys(catalog);
  if (!schoolName) {
    return `<div class="tab-panel school-selection-panel"><div class="school-selection-intro"><b>請先選擇學校</b><p>選定學校後，中央區域才會顯示該校的實驗實作試題。</p></div><div class="public-resource-grid school-selection-grid">${schoolNames.map(name => {
      const school = catalog[name];
      return `<button class="public-resource-card school-choice" type="button" data-science-lab-school="${name}"><span class="resource-badge official">學校</span><b>${name}</b><p>${school.city || ""} · 實驗實作試題</p><small>查看實作試題 →</small></button>`;
    }).join("")}</div></div>`;
  }
  const school = catalog[schoolName];
  if (!school) return `<div class="tab-panel empty-state"><div><span>🏫</span><b>找不到這所學校</b><p>請重新選擇學校。</p></div></div>`;
  const years = scienceSchoolYears(school);
  const labFiles = Object.fromEntries(years.map(year => {
    const value = school.files?.[year];
    const files = Array.isArray(value) ? value : value ? [{ label: "試題", path: value }] : [];
    return [year, files.filter(file => /實驗|實作/.test(`${file.label || ""} ${file.path || ""} ${file.url || ""}`))];
  }));
  return scienceExamPanel(schoolName, labFiles);
}

function giftedMathSchoolPanel(city, schoolName) {
  const catalog = window.juniorGiftedMathExamCatalog || {};
  const cities = Object.keys(catalog);
  if (!city) return "<div class=\"tab-panel school-selection-panel\"><div class=\"school-selection-intro\"><b>請先選擇縣市</b><p>選定縣市後，中央區域才會顯示該縣市的學校。</p></div><div class=\"public-resource-grid school-selection-grid\">" + cities.map(item => "<button class=\"public-resource-card school-choice\" type=\"button\" data-gifted-city=\"" + item + "\"><span class=\"resource-badge official\">縣市</span><b>" + item + "</b><p>數理資優班甄選</p><small>查看學校列表 →</small></button>").join("") + "</div></div>";
  const schools = catalog[city] || [];
  const school = schools.find(item => item.name === schoolName);
  if (!city) return `<div class="tab-panel empty-state"><div><span>📍</span><b>請先選擇縣市</b></div></div>`;
  if (!schoolName) {
    if (!schools.length) return `<div class="tab-panel empty-state"><div><span>🏫</span><b>${city} 尚未建檔學校資料</b><p>目前沒有可顯示的正式數理資優班學校題庫。</p></div></div>`;
    return `<div class="tab-panel school-selection-panel"><div class="school-selection-intro"><b>請選擇 ${city} 的學校</b><p>選定學校後，中央區域才會顯示該校的歷屆試題。</p></div><div class="public-resource-grid school-selection-grid">${schools.map(item => `<button class="public-resource-card school-choice" type="button" data-gifted-school="${city}::${item.name}"><span class="resource-badge official">學校</span><b>${item.name}</b><p>${item.detail || "數理資優班甄選試題"}</p><small>查看該校試題 →</small></button>`).join("")}</div></div>`;
  }
  if (!school) return `<div class="tab-panel empty-state"><div><span>🏫</span><b>${city} 尚未建檔學校資料</b><p>目前沒有可顯示的正式數理資優班學校題庫。</p></div></div>`;
  const files = school.files || [];
  if (!files.length) return `<div class="tab-panel empty-state"><div><span>📂</span><b>${city}｜${school.name}</b><p>目前尚未建檔試題。</p></div></div>`;
  return `<div class="tab-panel public-resource-panel"><div class="rights-banner"><b>${city}｜${school.name}</b><p>以下是已核對的學校官方題庫或正哥愛數學試題頁。各來源所收錄的科目與年份，請以原站內容為準。</p></div><div class="public-resource-grid">${files.map(file => `<a class="public-resource-card" href="${file.url}" target="_blank" rel="noopener noreferrer"><span class="resource-badge ${file.source === "正哥愛數學" ? "index" : "official"}">${file.source || "官方資料"}</span><b>${file.label}</b><p>${file.year || ""} ${file.detail || ""}</p><small>開啟來源 ↗</small></a>`).join("")}</div></div>`;
}

function giftedMathSelectionState() {
  const catalog = window.juniorGiftedMathExamCatalog || {};
  const cities = Object.keys(catalog);
  const city = learningState.giftedCity || "";
  const school = learningState.giftedSchool || "";
  return { catalog, cities, city, school, schools: catalog[city] || [] };
}

function subjectSidebar(subjectNames, id) {
  const level = catalogLevels[id];
  return subjectNames.map(subject => {
    if (id === "junior-gifted" && subject === "數理資優班甄選") {
      const state = giftedMathSelectionState();
      return `<details class="subject-group" ${learningState.sidebarOpen && subject === learningState.subject ? "open" : ""}><summary data-subject="${subject}"><span>${subject}</span><span aria-hidden="true">⌄</span></summary><ul class="topic-list gifted-math-tree">${state.cities.map(city => `<li><details class="city-group" ${city === state.city ? "open" : ""}><summary data-gifted-city="${city}">${city}</summary><ul class="topic-list">${(state.catalog[city] || []).length ? state.catalog[city].map(item => `<li><button class="topic-button ${state.city === city && state.school === item.name ? "active" : ""}" data-gifted-school="${city}::${item.name}">${item.name}</button></li>`).join("") : `<li class="topic-empty">尚未建檔學校</li>`}</ul></details></li>`).join("")}</ul></details>`;
    }
    const subjectData = level?.subjects?.[subject];
    const subjectTopics = Array.isArray(subjectData) ? [...subjectData] : [...(subjectData?.[learningState.order] || subjectData?.curriculum || [])];
    if ((id === "junior" && subject === "數學") || (id === "junior-gifted" && subject === "資優數學主題")) subjectTopics.unshift("證明與公式");
    if (id === "senior" && ["數學", "物理", "化學"].includes(subject)) {
      subjectTopics.unshift("公式表");
      subjectTopics.unshift("證明");
    }
    if ((id === "junior" && subject === "理化") || (id === "junior-gifted" && subject === "資優自然主題")) subjectTopics.unshift("公式表");
    return `<details class="subject-group" ${learningState.sidebarOpen && subject === learningState.subject ? "open" : ""}><summary data-subject="${subject}"><span>${subjectDisplayName(id, subject)}</span><span aria-hidden="true">⌄</span></summary><ul class="topic-list">${subjectTopics.map(topic => `<li><button class="topic-button ${subject === learningState.subject && topic === learningState.topic ? "active" : ""}" data-topic="${topic}" data-topic-subject="${subject}">${topic}</button></li>`).join("")}</ul></details>`;
  }).join("");
}
function publicResourcePanel(catalog) {
  const rightsNotice = `<div class="rights-banner resource-rights-notice"><b>檔案權利與存取說明</b><p>試題檔案的著作權與檔案權利歸出題方所有。本站僅提供原始公開連結；若 Google Drive 顯示沒有存取權，Knovatrix 無法代為處理，請向檔案擁有者或出題方申請存取。</p></div>`;
  return `<div class="tab-panel public-resource-panel">${rightsNotice}<h4>${catalog.title}</h4><div class="public-resource-grid">${catalog.items.map(item => {
    const href = item.file || item.url;
    const isPdf = item.file && /\.pdf(?:$|[?#])/i.test(item.file);
    const action = isPdf ? "在新分頁預覽 PDF ↗" : item.file ? "站內下載檔案 ↓" : item.url ? "前往官方發布頁面 ↗" : "待主辦單位提供公開授權";
    const content = `<span class="resource-badge ${item.status}">${item.badge}</span><b>${item.title}</b><p>${item.detail}</p><small>${action}</small>`;
    if (!href) return `<div class="public-resource-card restricted">${content}</div>`;
    const linkMode = isPdf || item.url ? `target="_blank" rel="noopener noreferrer"` : "download";
    return `<a class="public-resource-card" href="${href}" ${linkMode}>${content}</a>`;
  }).join("")}</div></div>`;
}

function ckGiftedExamPanel(topic) {
  const year = String(topic).match(/\d{2,3}/)?.[0];
  const catalog = window.ckGiftedExamCatalog;
  const files = year ? catalog?.years?.[year] || [] : [];
  if (!files.length) return `<div class="tab-panel empty-state"><div><span>📂</span><b>這個學年度尚無檔案</b></div></div>`;
  const labels = {
    91: ["科學能力測驗（一）試題", "科學能力測驗（一）答案", "科學能力測驗（二）試題", "科學能力測驗（二）答案"],
    92: ["科學能力測驗（一）試題", "科學能力測驗（一）答案", "科學能力測驗（二）試題", "科學能力測驗（二）填充答案", "科學能力測驗（二）計算題答案"],
    93: ["科學能力測驗（一）試題", "科學能力測驗（一）答案", "科學能力測驗（二）試題", "科學能力測驗（二）答案"],
    94: ["人文社會測驗（一）試題", "人文社會測驗（一）答案", "科學能力測驗（一）試題", "科學能力測驗（一）答案", "人文社會測驗（二）試題", "科學能力測驗（二）試題"],
    95: ["人文社會測驗（一）試題", "人文社會測驗（一）答案", "科學能力測驗（一）試題", "科學能力測驗（一）答案", "人文社會測驗（二）試題", "科學能力測驗（二）試題", "科學能力測驗（二）答案"],
    96: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數理科學測驗（一）試題", "數理科學測驗（一）解答", "人文社會測驗（二）試題", "數理科學測驗（二）試題"],
    97: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數理科學測驗（一）試題", "數理科學測驗（一）解答", "人文社會測驗（二）試題", "數理科學測驗（二）試題"],
    98: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數理科學測驗（一）試題", "數理科學測驗（一）解答", "人文社會測驗（二）試題", "數理科學測驗（二）試題"],
    99: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數學", "人文社會測驗（二）試題", "自然", "語文表達試題", "選擇題答案"],
    100: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數學", "人文社會測驗（二）試題", "自然", "數學與自然選擇題答案", "國語文表達試題"],
    101: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數學", "數學選擇題解答", "人文社會測驗（二）試題", "自然", "自然選擇題解答", "國語文表達試題"],
    102: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數學", "數學選擇題解答", "人文社會測驗（二）試題", "自然", "自然選擇題解答", "國語文表達試題"],
    103: ["人文社會測驗（一）試題", "人文社會測驗（一）解答", "數學", "人文社會測驗（二）試題", "自然", "國語文表達試題", "數學與自然選擇題解答"],
    104: ["人文社會科學試題", "數學", "語文表達試題", "人文社會選擇題解答", "自然", "自然選擇題解答"],
    105: ["人文社會科學試題", "數學", "語文表達試題", "人文社會選擇題解答", "自然", "自然選擇題解答"],
    109: ["人文社會科學試題", "數學", "語文表達試題", "自然", "自然選擇題答案"],
    110: ["人文社會科學試題", "數學", "語文表達試題", "自然", "自然選擇題答案"]
  };
  return `<div class="tab-panel public-resource-panel"><div class="rights-banner"><b>建中資優班官方歷屆試題</b><p>${year} 學年度共 ${files.length} 份試題或答案。點擊後會在新分頁開啟 PDF 預覽。</p></div><h4>${year} 學年度</h4><div class="public-resource-grid">${files.map((file, index) => `<a class="public-resource-card" href="${file.url}" target="_blank" rel="noopener noreferrer"><span class="resource-badge official">官方 PDF</span><b>${labels[year]?.[index] || file.label}</b><p>臺北市立建國高級中學資優班甄選資料</p><small>在新分頁預覽 PDF ↗</small></a>`).join("")}</div><p><a href="${catalog.source}" target="_blank" rel="noopener noreferrer">查看建中官方歷屆試題總頁面 ↗</a></p></div>`;
}

function scienceQualificationExamPanel(topic) {
  const year = String(topic).match(/\d{3}/)?.[0];
  const catalog = window.scienceQualificationExamCatalog;
  const files = year ? catalog?.years?.[year] || [] : [];
  if (!files.length) return `<div class="tab-panel empty-state"><div><span>📂</span><b>這個學年度尚無檔案</b></div></div>`;
  return `<div class="tab-panel public-resource-panel"><div class="rights-banner"><b>全國科學班聯合學科資格考</b><p>${year} 學年度共 ${files.length} 份官方試題或參考答案，點擊後直接在新分頁開啟 PDF 預覽。</p></div><h4>${year} 學年度</h4><div class="public-resource-grid">${files.map(file => `<a class="public-resource-card" href="${file.url}" target="_blank" rel="noopener noreferrer"><span class="resource-badge official">官方 PDF</span><b>${file.label}</b><p>高級中等學校科學班聯合學科資格考</p><small>在新分頁預覽 PDF ↗</small></a>`).join("")}</div><p><a href="${catalog.source}" target="_blank" rel="noopener noreferrer">查看官方歷屆試題總頁面 ↗</a></p></div>`;
}

function videoPanel(levelId, subject, topic) {
  const query = encodeURIComponent(`${subject} ${topic} 教學 解題`);
  const cards = [{
    title: `YouTube｜搜尋「${topic}」教學與解題`,
    url: `https://www.youtube.com/results?search_query=${query}`,
    detail: "依本單元名稱搜尋公開教學、題目解析與實驗示範。"
  }];
  return `<div class="tab-panel public-resource-panel"><div class="rights-banner"><b>影音解題與延伸學習</b><p>先從可靠來源觀看，再回到本單元重點筆記整理觀念。</p></div><div class="public-resource-grid">${cards.map(card => `<a class="public-resource-card" href="${card.url}" target="_blank" rel="noopener noreferrer"><span class="resource-badge official">公開影音來源</span><b>${card.title}</b><p>${card.detail}</p><small>開啟來源 ↗</small></a>`).join("")}</div></div>`;
}

function legacyFeaturedNotesPanel(levelId, subject, topic) {
  if (arguments.length === 2) {
    topic = subject;
    subject = levelId;
    levelId = "elementary-gifted";
  }
  const featuredNotes = window.featuredNotesCatalog?.[levelId]?.[subject]?.[topic]
    || (levelId === "elementary-gifted" ? window.elementaryFeaturedNotes?.[subject]?.[topic] : [])
    || [];
  if (!featuredNotes.length) {
    return `<section class="featured-notes"><div class="featured-notes-head"><div><b>精選筆記</b><span>這裡會收錄同學投稿的高品質筆記、圖解或整理檔。</span></div><a href="#/contribute">踴躍投稿 →</a></div><div class="featured-notes-empty">目前尚無精選筆記，歡迎踴躍投稿。</div></section>`;
  }
  return `<section class="featured-notes"><div class="featured-notes-head"><div><b>精選筆記</b><span>同學投稿與社群整理的延伸學習素材。</span></div><a href="#/contribute">投稿筆記 →</a></div><div class="featured-notes-grid">${featuredNotes.map(note => {
    const content = `<b>${note.title}</b><p>${note.detail || "適合搭配本單元複習的補充筆記。"}</p><small>${note.author ? `投稿者：${note.author}` : "精選筆記"}</small>`;
    return note.url
      ? `<a class="featured-note-card" href="${note.url}" target="_blank" rel="noopener noreferrer">${content}</a>`
      : `<div class="featured-note-card">${content}</div>`;
  }).join("")}</div></section>`;
}

function getFeaturedNotes(levelId, subject, topic) {
  return window.featuredNotesCatalog?.[levelId]?.[subject]?.[topic]
    || (levelId === "elementary-gifted" ? window.elementaryFeaturedNotes?.[subject]?.[topic] : [])
    || [];
}

function featuredNoteCard(note) {
  const content = `<b>${note.title}</b><p>${note.detail || "重點整理與延伸學習筆記。"}</p><small>${note.author ? `投稿者：${note.author}` : "精選筆記"}</small>`;
  return note.url
    ? `<a class="featured-note-card" href="${note.url}" target="_blank" rel="noopener noreferrer">${content}</a>`
    : `<div class="featured-note-card">${content}</div>`;
}

function featuredNotesPanel(levelId, subject, topic) {
  if (arguments.length === 2) {
    topic = subject;
    subject = levelId;
    levelId = "elementary-gifted";
  }
  const featuredNotes = getFeaturedNotes(levelId, subject, topic);
  if (!featuredNotes.length) {
    return `<section class="featured-notes"><div class="featured-notes-head"><div><b>精選筆記</b><span>這裡會收錄同學投稿的高品質筆記、圖解或整理檔。</span></div><div class="featured-notes-actions"><a href="#/contribute">踴躍投稿 →</a></div></div><div class="featured-notes-empty">目前尚無精選筆記，歡迎踴躍投稿。</div></section>`;
  }
  const notesUrl = `#/notes?level=${encodeURIComponent(levelId)}&subject=${encodeURIComponent(subject)}&topic=${encodeURIComponent(topic)}`;
  const actions = `${featuredNotes.length > 3 ? `<a href="${notesUrl}">查看更多（${featuredNotes.length}）→</a>` : ""}<a href="#/contribute">投稿筆記 →</a>`;
  return `<section class="featured-notes"><div class="featured-notes-head"><div><b>精選筆記</b><span>同學投稿與社群整理的延伸學習素材。</span></div><div class="featured-notes-actions">${actions}</div></div><div class="featured-notes-grid">${featuredNotes.slice(0, 3).map(featuredNoteCard).join("")}</div></section>`;
}

function ensureFeaturedNotes(panelHtml, levelId, subject, topic) {
  return panelHtml.includes("featured-notes")
    ? panelHtml
    : `${panelHtml}${featuredNotesPanel(levelId, subject, topic)}`;
}

function juniorMathProofFiles(gifted = false) {
  const catalog = window.juniorMathProofCatalog;
  if (!catalog) return [];
  const proofFiles = gifted ? catalog.allProofs : catalog.curriculumProofs;
  return [
    ...proofFiles.map(name => ({ name, kind: "proofs" })),
    { name: catalog.formulaFiles.math, kind: "formulas" }
  ];
}

function seniorProofFiles(subject) {
  return (window.seniorMathProofCatalog?.proofsBySubject?.[subject] || [])
    .map(name => ({ name, kind: "senior-proofs" }));
}

function seniorFormulaFiles(subject) {
  const formulaFiles = {
    "數學": { name: "高中數學公式表.docx", folder: "files/senior/formulas/math" },
    "物理": { name: "高中物理公式表.docx", folder: "files/senior/formulas/physics" },
    "化學": { name: "高中化學公式表.docx", folder: "files/senior/formulas/chemistry" }
  };
  const file = formulaFiles[subject];
  return file ? [{ ...file, kind: "senior-formulas" }] : [];
}

function juniorScienceFormulaFiles() {
  const catalog = window.juniorMathProofCatalog;
  if (!catalog) return [];
  return [
    { name: catalog.formulaFiles.physics, kind: "formulas" },
    { name: catalog.formulaFiles.chemistry, kind: "formulas" }
  ];
}

function elementaryNotesPanel(subject, topic) {
  const noteSets = {
    "數學": {
      title: "數學資優與私中特訓重點",
      subtitle: "熟練核心心法、速算技巧與必考題型。",
      notes: window.elementaryMathNotes
    },
    "自然科學": {
      title: "自然科學資優特訓重點",
      subtitle: "聚焦實驗變因、進階原理、計算題型與易錯陷阱。",
      notes: window.elementaryScienceNotes
    },
    "小學科展與生活探究": {
      title: "科學探究與專題研究方法",
      subtitle: "掌握完整探究流程，建立正確邏輯、研究態度與發表能力。",
      notes: window.elementaryExhibitionNotes
    }
  };
  const noteSet = noteSets[subject];
  const notes = noteSet?.notes?.[topic] || null;
  if (!notes) {
    return `<div class="tab-panel"><ul class="note-list"><li>單元核心觀念與公式將顯示於此</li><li>常見陷阱與學長姐解題心法</li><li>相關必修實驗、探究步驟與安全提醒</li></ul></div>`;
  }
  return `<div class="tab-panel"><div class="note-intro"><b>${noteSet.title}</b><span>${noteSet.subtitle}</span></div><ul class="note-list detailed-notes">${notes.map(note => `<li>${formatLearningMath(note)}</li>`).join("")}</ul></div>`;
}

function juniorNotesPanel(subject, topic) {
  const noteSets = {
    "數學": {
      title: "國中數學會考與資優銜接重點",
      subtitle: "統整三年核心單元、速解公式與易混淆陷阱。",
      notes: window.juniorMathNotes
    },
    "生物": {
      title: "國中生物會考特訓重點",
      subtitle: "聚焦實驗操作、圖表判讀、生理關聯與易混淆名詞。",
      notes: window.juniorBiologyNotes
    },
    "理化": {
      title: "國中理化八、九年級會考特訓重點",
      subtitle: "統整化學基礎、熱學、光學、力學、電學、磁學與進階物理。",
      notes: window.juniorPhysicsChemistryNotes
    },
    "地球科學": {
      title: "國中地球科學九年級會考特訓重點",
      subtitle: "聚焦圖表判讀、天文空間概念與台灣本土環境。",
      notes: window.juniorEarthScienceNotes
    }
  };
  const noteSet = noteSets[subject];
  const notes = noteSet?.notes?.[topic] || null;
  if (!notes) {
    return `<div class="tab-panel"><ul class="note-list"><li>單元核心觀念與公式將顯示於此</li><li>常見陷阱與會考解題心法</li><li>相關實驗、圖表判讀與比較表</li></ul></div>`;
  }
  return `<div class="tab-panel"><div class="note-intro"><b>${noteSet.title}</b><span>${noteSet.subtitle}</span></div><ul class="note-list detailed-notes">${notes.map(note => `<li>${formatLearningMath(note)}</li>`).join("")}</ul></div>`;
}

function juniorGiftedNotesPanel(subject, topic) {
  const noteSets = {
    "資優數學主題": {
      title: "國中資優數學特訓重點",
      subtitle: "整除、代數、幾何、組合與證明方法的競賽銜接。",
      notes: window.juniorGiftedMathNotes
    },
    "資優自然主題": {
      title: "國中資優自然特訓重點",
      subtitle: "力學、化學、生物、地科與跨科實驗的高階觀念。",
      notes: window.juniorGiftedScienceNotes
    },
    "科學班實驗實作": {
      title: "科學班實驗實作特訓重點",
      subtitle: "安全操作、定量分析、資料擬合與實驗報告的完整流程。",
      notes: window.juniorGiftedLabNotes
    }
  };
  const noteSet = noteSets[subject];
  const notes = noteSet?.notes?.[topic] || null;
  if (!noteSet || !notes) {
    return `<div class="tab-panel"><ul class="note-list"><li>本主題的競賽觀念整理正在補充中。</li><li>可先搭配試題與跨科圖表練習建立解題框架。</li></ul></div>`;
  }
  return `<div class="tab-panel"><div class="note-intro"><b>${noteSet.title}</b><span>${noteSet.subtitle}</span></div><ul class="note-list detailed-notes">${notes.map(note => `<li>${formatLearningMath(note)}</li>`).join("")}</ul></div>`;
}

function seniorGiftedNotesPanel(subject, topic) {
  const noteSets = {
    "高中數學競賽高階理論": {
      title: "高中數學競賽高階理論",
      subtitle: "整理數論、代數、幾何、組合與高階奧林匹亞工具。",
      notes: window.seniorGiftedMathAdvancedNotes
    },
    "高中自然科學高階特訓": {
      title: "高中自然科學、科學班與奧賽複賽高階特訓",
      subtitle: "聚焦物理建模、化學分析、生物實驗、地科推理與不確定度。",
      notes: window.seniorGiftedScienceAdvancedNotes
    }
  };
  const noteSet = noteSets[subject];
  const notes = noteSet?.notes?.[topic] || null;
  if (!notes) {
    return `<div class="tab-panel"><ul class="note-list"><li>競賽核心理論與高階解題工具將顯示於此</li><li>複賽、選訓與科學班資格考常見題型</li><li>實驗、模型、圖表與證明策略整理</li></ul></div>`;
  }
  return `<div class="tab-panel"><div class="note-intro"><b>${noteSet.title}</b><span>${noteSet.subtitle}</span></div><ul class="note-list detailed-notes">${notes.map(note => `<li>${formatLearningMath(note)}</li>`).join("")}</ul></div>`;
}

function seniorNotesPanel(subject, topic) {
  const noteSets = {
    "數學": {
      title: "高中數學學測與分科重點",
      subtitle: "統整必修、數學 A、數學 B 的核心公式與解題心法。"
    },
    "物理": {
      title: "高中物理學測與分科重點",
      subtitle: "統整必修與選修物理的模型、公式推導與物理直觀。"
    },
    "化學": {
      title: "高中化學學測與分科重點",
      subtitle: "統整必修與選修化學的反應模型、計量與實驗要點。"
    },
    "生物": {
      title: "高中生物學測與分科重點",
      subtitle: "統整細胞、遺傳、生理、演化與生態的核心機制。"
    },
    "地球科學": {
      title: "高中地球科學學測與分科重點",
      subtitle: "統整地質、大氣、海洋、天文與宇宙觀測重點。"
    }
  };
  const noteSet = noteSets[subject];
  const notes = window.seniorGeneralNotes?.[subject]?.[topic] || null;
  if (!noteSet || !notes) {
    return `<div class="tab-panel"><ul class="note-list"><li>單元核心觀念與公式將顯示於此</li><li>常見陷阱與學測、分科解題心法</li><li>相關實驗、圖表判讀與模型整理</li></ul></div>`;
  }
  return `<div class="tab-panel"><div class="note-intro"><b>${noteSet.title}</b><span>${noteSet.subtitle}</span></div><ul class="note-list detailed-notes">${notes.map(note => `<li>${formatLearningMath(note)}</li>`).join("")}</ul></div>`;
}

function elementaryExhibitionPanel() {
  return `<div class="tab-panel resource-panel"><div class="rights-banner"><b>小學科展與生活探究</b><p>從生活觀察、問題形成到研究成果展示，這裡提供官方科展作品與探究資源。</p></div><a class="public-resource-card" href="https://twsf.ntsec.gov.tw/Article.aspx?a=41&lang=1" target="_blank" rel="noopener noreferrer"><span class="resource-badge official">官方資源</span><b>全國中小學科展作品與資料庫</b><p>國立臺灣科學教育館官方科展資源。</p><small>開啟官方資源 ↗</small></a></div>`;
}

function tabPanel(tab, levelId, subject, topic) {
  if (tab === "resources" && levelId === "elementary-gifted" && subject === "小學科展與生活探究") return elementaryExhibitionPanel();
  if (tab === "notes" && levelId === "elementary-gifted") return elementaryNotesPanel(subject, topic);
  if (tab === "notes" && levelId === "junior") return ensureFeaturedNotes(juniorNotesPanel(subject, topic), levelId, subject, topic);
  if (tab === "notes" && levelId === "junior-gifted") return ensureFeaturedNotes(juniorGiftedNotesPanel(subject, topic), levelId, subject, topic);
  if (tab === "notes" && levelId === "senior") return ensureFeaturedNotes(seniorNotesPanel(subject, topic), levelId, subject, topic);
  if (tab === "notes" && levelId === "senior-gifted") return ensureFeaturedNotes(seniorGiftedNotesPanel(subject, topic), levelId, subject, topic);
  if (tab === "notes") return `<div class="tab-panel"><ul class="note-list"><li>單元核心觀念與公式將顯示於此</li><li>常見陷阱與學長姐解題心法</li><li>相關必修實驗、探究步驟與安全提醒</li></ul></div>`;
  if (tab === "files" && levelId === "junior-gifted" && subject === "數理資優班甄選") return giftedMathSchoolPanel(learningState.giftedCity, learningState.giftedSchool);
  if (tab === "lab" && levelId === "junior-gifted" && subject === "科學班甄選考古題") return scienceLabExamPanel(topic);
  if (tab === "files" && levelId === "junior-gifted" && subject === "科學班甄選考古題") return scienceExamPanel(topic);
  if (tab === "solutions" && levelId === "junior-gifted" && subject === "科學班甄選考古題") return scienceMathSolutionsPanel(topic);
  if (tab === "files" && levelId === "senior-gifted" && subject === "科學班聯合學科資格考") return scienceQualificationExamPanel(topic);
  if (tab === "files" && levelId === "junior-gifted" && subject === "張進通許世賢國中數學能力競試" && !window.getPublicResources?.(levelId, subject, topic)) return `<div class="tab-panel empty-state"><div><span>📂</span><b>${topic}</b><p>目前沒有檔案。</p></div></div>`;
  const isAnnualExamArchive =
    (levelId === "junior" && subject === "會考歷屆") ||
    (levelId === "senior" && subject === "學測／分科歷屆");
  if (tab === "files" && isAnnualExamArchive) {
    const archiveResources = window.getPublicResources?.(levelId, subject, topic);
    return archiveResources
      ? `${annualArchivePageLinks(levelId, topic)}${publicResourcePanel(archiveResources)}`
      : `<div class="tab-panel empty-state"><div><span>📂</span><b>${topic}</b><p>此年度官方試題資料尚未建檔。</p></div></div>`;
  }

  if (tab === "files" && hasPracticeBank(levelId, subject)) return practiceLinkPanel(levelId, subject, topic);
  const publicResources = tab === "files" ? window.getPublicResources?.(levelId, subject, topic) : null;
  if (publicResources) return publicResourcePanel(publicResources);
  if (tab === "files") return `<div class="tab-panel empty-state"><div><span>📂</span><b>PDF 題庫尚未上架</b><br>未來將依年份、來源與難度自動整理在這裡。</div></div>`;
  if (tab === "solutions") return `<div class="tab-panel empty-state"><div><span>💡</span><b>文字解題整理中</b><p>本站解題會以文字推導、圖解與關鍵步驟呈現，不自動放入影音搜尋連結。</p></div></div>`;
  return videoPanel(levelId, subject, topic);
}

function aboutPage() {
  return `<section class="page-hero"><div class="wrap reveal"><p class="eyebrow">About Knovatrix</p><h1>關於我們</h1><p class="lead">Knovatrix 是一個由我獨自建立的學習整理網站。</p></div></section><section class="section"><div class="wrap"><div class="info-grid"><article class="info-card"><span class="big-icon">🎯</span><h3>創立動機</h3><p>我在準備考試時，常遇到試題、答案與學習資料分散在不同網站，查找和整理都很不方便。因此我建立 Knovatrix，希望把值得保存的學習資源集中整理，讓準備考試與自主學習更有效率。</p></article><article class="info-card"><span class="big-icon">🧭</span><h3>整理方式</h3><p>網站依學制、學科、單元與競賽分類，逐步加入試題、參考答案、重點整理與官方資源。</p></article><article class="info-card"><span class="big-icon">📚</span><h3>網站定位</h3><p>Knovatrix 只負責整理與導覽公開學習資料，題目與內容的著作權仍歸原出題方或原作者所有。</p></article><article class="info-card"><span class="big-icon">🌱</span><h3>持續更新</h3><p>這是一個持續建置中的個人專案，會依照實際需求逐步補充資料、修正錯誤並改善使用體驗。</p></article><article class="info-card"><span class="big-icon">🗂️</span><h3>內容架構</h3><p>從一般課綱、資優延伸到競賽與歷屆試題，依學制、學科、專題和年份整理，讓你可以先看索引，再逐步縮小到需要的單元。</p></article><article class="info-card"><span class="big-icon">🔎</span><h3>我們重視什麼</h3><p>除了整理知識，也重視實驗操作、圖表判讀、解題思路與資料來源。希望每一份內容都能幫助你理解問題，而不只是記住答案。</p></article><article class="info-card"><span class="big-icon">🤝</span><h3>一起共創</h3><p>如果你發現單元遺漏、連結失效或資料需要修正，可以透過意見與共創頁面回報。網站會持續依照實際需求更新，讓資源越來越完整。</p></article></div></div></section>`;
}

function resourcesPage() {
  return `<section class="page-hero"><div class="wrap reveal"><p class="eyebrow">More Learning Resources</p><h1>更多學習資源</h1><p class="lead">整理值得參考的學習網站與工具，方便你延伸探索。</p></div></section><section class="section"><div class="wrap"><div class="callout"><div><p class="eyebrow">TeachMart</p><h2>台灣原創數位教材市集</h2><p>TeachMart 提供國小至高中等不同階段的原創講義、教材、學習單與考試資源，學生和家長可依需求瀏覽，並依各教材授權線上閱讀或下載。</p><p><strong>免責聲明：</strong>TeachMart 為外部教材平台；商品內容、價格、購買與下載方式及平台服務，請以 TeachMart 頁面公告為準。Knovatrix 僅提供平台資訊與連結。</p><a href="https://ryan112243.github.io/Knovatrix/#/">回 Knovatrix 首頁</a></div><a class="button" href="https://shop-teachmart.com/s/cQsaSF?tab=materials" target="_blank" rel="noopener noreferrer">瀏覽 TeachMart 教材市集 ↗</a></div></div></section>`;
}

function contributePage() {
  return `<section class="page-hero"><div class="wrap reveal"><p class="eyebrow">Anonymous contribution</p><h1>你的回饋，會讓<br>下一份資源更好。</h1><p class="lead">三個完全匿名的入口，沒有姓名欄位。選擇最符合目的的表單，資料就能準確進入對應的處理流程。</p></div></section><section class="section"><div class="wrap"><div class="info-grid">${forms.map((f, i) => `<article class="info-card form-card"><span class="big-icon">${f.icon}</span><h3>${f.title}</h3><p>${f.desc}</p><ul>${f.fields.map(x => `<li>${x}</li>`).join("")}</ul><a class="button" href="${formLinks[i]}" target="_blank" rel="noopener noreferrer">開啟匿名表單 →</a></article>`).join("")}</div><div class="callout contact-callout"><div><h3>其他問題</h3><p>如果有任何其他方面的問題，請聯絡 <a href="mailto:yutze0314+Knovatrix@gmail.com">yutze0314+Knovatrix@gmail.com</a>。</p></div></div><div class="callout"><div><h3>隱私說明</h3><p>表單不收集稱呼或姓名；若使用檔案上傳，Google 會要求投稿者登入，表單頁會清楚標示。</p></div></div></div></section>`;
}

function supportPage() {
  return `<section class="page-hero"><div class="wrap reveal"><p class="eyebrow">Support the project</p><h1>一起維持知識庫，<br>長久而自由地運作。</h1><p class="lead">你的支持將用於網站服務、題目數位化、圖解製作與教學影片器材。加密貨幣贊助已開放。</p></div></section><section class="section"><div class="wrap"><div class="info-grid crypto-grid">
    <article class="info-card crypto-card crypto-combined"><span class="big-icon">⬡</span><h3>加密貨幣贊助</h3><p>EVM 與 Solana 網路皆可使用，請依照幣別與網路選擇正確地址。</p><div class="crypto-wallet-list"><div class="crypto-wallet"><b>EVM 網路</b><p>接受 ETH、USDT 與 USDC。</p><div class="network-list"><span>Arbitrum</span><span>Optimism</span><span>Base</span></div><div class="wallet-block"><small>收款地址</small><code>0x219Ac5c16dD7011Ff2c7a6DCF58F82Aa2F4aC88c</code><button class="copy-button" data-copy="0x219Ac5c16dD7011Ff2c7a6DCF58F82Aa2F4aC88c">複製地址</button></div></div><div class="crypto-wallet"><b>Solana</b><p>使用 Solana Mainnet，接受 SOL、USDT 與 USDC。</p><div class="network-list"><span>Solana Mainnet</span></div><div class="wallet-block"><small>收款地址</small><code>9LKm1a5gQjb2armKxAeURWWT4RsFgeGPBTESzH1Kikrm</code><button class="copy-button" data-copy="9LKm1a5gQjb2armKxAeURWWT4RsFgeGPBTESzH1Kikrm">複製地址</button></div></div></div></article>
  </div></div></section>`;
}

function notesPage(params) {
  const levelId = params.get("level") || "";
  const subject = params.get("subject") || "";
  const topic = params.get("topic") || "";
  const level = levels.find(item => item.id === levelId);
  const notes = getFeaturedNotes(levelId, subject, topic);
  const backUrl = levelId && subject && topic
    ? `#/learn/${levelId}?subject=${encodeURIComponent(subject)}&topic=${encodeURIComponent(topic)}`
    : "#/";
  const context = [level?.name, subject, topic].filter(Boolean).join("｜");
  return `<section class="page-hero"><div class="wrap reveal"><div class="breadcrumbs"><a href="${backUrl}">返回學習頁</a></div><p class="eyebrow">Featured notes</p><h1>精選筆記</h1><p class="lead">${context || "完整收錄社群投稿與整理筆記。"}</p></div></section><section class="section notes-page-section"><div class="wrap">${notes.length ? `<div class="featured-notes-grid all-notes-grid">${notes.map(featuredNoteCard).join("")}</div>` : `<div class="featured-notes-empty">目前尚無精選筆記，歡迎踴躍投稿。</div>`}</div></section>`;
}

function notFound() {
  return `<section class="page-hero"><div class="wrap"><p class="eyebrow">404</p><h1>這個座標還不存在。</h1><p class="lead">回到首頁，從學習矩陣重新選擇一條路。</p><div class="button-row"><a class="button" href="#/">回到首頁</a></div></div></section>`;
}

function render({ scrollToTop = false, preserveScroll = false } = {}) {
  const savedScroll = preserveScroll
    ? {
      pageY: window.scrollY,
      sidebarY: document.querySelector(".sidebar")?.scrollTop || 0
    }
    : null;
  const rawPath = location.hash.slice(1) || "/";
  const [path, queryString = ""] = rawPath.split("?");
  const routeLevel = path.startsWith("/learn/") ? path.split("/")[2] : null;
  if (routeLevel !== learningState._routeLevel) {
    learningState = { index: true, subject: null, topic: null, tab: "notes", order: "curriculum", sidebarOpen: false, giftedCity: null, giftedSchool: null, scienceLabSchool: null, _routeLevel: routeLevel };
  }
  if (path.startsWith("/learn/")) {
    const params = new URLSearchParams(queryString);
    if (params.has("subject")) { learningState.subject = params.get("subject"); learningState.index = false; }
    if (!params.has("subject")) { learningState.index = true; learningState.subject = null; learningState.topic = null; }
    if (params.has("topic")) learningState.topic = params.get("topic");
    if (params.has("tab")) learningState.tab = params.get("tab");
    if (params.has("order")) learningState.order = params.get("order");
    if (params.has("city")) learningState.giftedCity = params.get("city");
    if (params.has("school")) learningState.giftedSchool = params.get("school");
    if (params.has("school")) learningState.scienceLabSchool = params.get("school");
  }
  learningState = path.startsWith("/learn/") ? learningState : { index: true, subject: null, topic: null, tab: "notes", order: "curriculum", sidebarOpen: false, giftedCity: null, giftedSchool: null, scienceLabSchool: null, _routeLevel: null };
  if (path === "/") main.innerHTML = homePage();
  else if (path.startsWith("/learn/")) main.innerHTML = learnPage(path.split("/")[2]);
  else if (path === "/notes") main.innerHTML = notesPage(new URLSearchParams(queryString));
  else if (path === "/resources") main.innerHTML = resourcesPage();
  else if (path === "/about") main.innerHTML = aboutPage();
  else if (path === "/contribute") main.innerHTML = contributePage();
  else if (path === "/support") main.innerHTML = supportPage();
  else main.innerHTML = notFound();
  if (path.startsWith("/learn/")) syncLearningUrl({ push: false });
  updateNav(path);
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  if (scrollToTop) window.scrollTo(0, 0);
  else if (savedScroll) {
    const restoreScroll = () => {
      window.scrollTo({ top: savedScroll.pageY, left: 0, behavior: "auto" });
      const sidebar = document.querySelector(".sidebar");
      if (sidebar) sidebar.scrollTop = savedScroll.sidebarY;
    };
    restoreScroll();
    requestAnimationFrame(() => requestAnimationFrame(restoreScroll));
  }
  bindPageEvents();
}

function updateNav(path) {
  nav.querySelectorAll("a").forEach(a => {
    const target = a.getAttribute("href").slice(1);
    a.classList.toggle("active", target === path);
  });
}

function syncLearningUrl({ push = true } = {}) {
  const route = (location.hash.slice(1) || "/").split("?")[0];
  if (!route.startsWith("/learn/")) return;
  const params = new URLSearchParams();
  if (learningState.subject) params.set("subject", learningState.subject);
  if (learningState.topic) params.set("topic", learningState.topic);
  if (learningState.tab && learningState.tab !== "notes") params.set("tab", learningState.tab);
  if (learningState.order && learningState.order !== "curriculum") params.set("order", learningState.order);
  if (learningState.subject === "數理資優班甄選") {
    if (learningState.giftedCity) params.set("city", learningState.giftedCity);
    if (learningState.giftedSchool) params.set("school", learningState.giftedSchool);
  } else if (learningState.subject === "科學班甄選考古題" && learningState.scienceLabSchool) params.set("school", learningState.scienceLabSchool);
  const nextHash = `#${route}${params.toString() ? `?${params.toString()}` : ""}`;
  const nextUrl = `${location.pathname}${location.search}${nextHash}`;
  if (nextUrl === `${location.pathname}${location.search}${location.hash}`) return;
  history[push ? "pushState" : "replaceState"]({}, "", nextUrl);
}

function bindPageEvents() {
  document.querySelectorAll("[data-subject]").forEach(b => b.addEventListener("click", event => { event.preventDefault(); const group = b.closest(".subject-group"); if (group?.open && learningState.subject === b.dataset.subject) { learningState.sidebarOpen = false; group.removeAttribute("open"); return; } learningState.index = false; learningState.subject = b.dataset.subject; learningState.sidebarOpen = true; learningState.topic = null; learningState.tab = "notes"; if (learningState.subject === "數理資優班甄選") { learningState.giftedSchool = ""; learningState.scienceLabSchool = ""; } syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll("[data-index-subject]").forEach(b => b.addEventListener("click", () => { learningState.index = false; learningState.subject = b.dataset.indexSubject; learningState.topic = null; learningState.tab = "notes"; learningState.sidebarOpen = true; syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll("[data-collapse-sidebar]").forEach(b => b.addEventListener("click", () => { learningState.sidebarOpen = false; document.querySelectorAll(".subject-group[open]").forEach(group => group.removeAttribute("open")); }));
  document.querySelectorAll("[data-topic]").forEach(b => b.addEventListener("click", () => { if (b.dataset.topicSubject) learningState.subject = b.dataset.topicSubject; learningState.index = false; learningState.topic = b.dataset.topic; learningState.tab = "notes"; learningState.sidebarOpen = true; syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll("[data-gifted-city]").forEach(b => b.addEventListener("click", () => { learningState.giftedCity = b.dataset.giftedCity; learningState.giftedSchool = ""; learningState.subject = "數理資優班甄選"; learningState.tab = "files"; learningState.sidebarOpen = true; syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll("[data-gifted-school]").forEach(b => b.addEventListener("click", event => { event.stopPropagation(); const [city, school] = b.dataset.giftedSchool.split("::"); learningState.giftedCity = city; learningState.giftedSchool = school; learningState.subject = "數理資優班甄選"; learningState.topic = `${city}｜${school}`; learningState.tab = "files"; learningState.sidebarOpen = true; syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll("[data-science-lab-school]").forEach(b => b.addEventListener("click", () => { learningState.subject = "科學班甄選考古題"; learningState.scienceLabSchool = b.dataset.scienceLabSchool; learningState.topic = learningState.scienceLabSchool; learningState.tab = "files"; learningState.sidebarOpen = true; syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll("[data-tab]").forEach(b => b.addEventListener("click", () => {
    learningState.tab = b.dataset.tab;
    syncLearningUrl();
    document.querySelectorAll("[data-tab]").forEach(tab => {
      const active = tab.dataset.tab === learningState.tab;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    const content = document.querySelector(".learning-tab-content");
    if (content) content.innerHTML = tabPanel(learningState.tab, learningState._routeLevel, learningState.subject, learningState.topic);
  }));
  document.querySelectorAll("[data-order]").forEach(b => b.addEventListener("click", () => { learningState.order = b.dataset.order; syncLearningUrl(); render({ preserveScroll: true }); }));
  document.querySelectorAll(".placeholder-link").forEach(b => b.addEventListener("click", () => showToast("入口尚未設定，之後只需替換表單或金流網址。")));
  document.querySelectorAll(".copy-button").forEach(b => b.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(b.dataset.copy);
      showToast("地址已複製，轉帳前請再次核對網路與幣種。");
    } catch {
      const field = document.createElement("textarea");
      field.value = b.dataset.copy;
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
      showToast("地址已複製，轉帳前請再次核對網路與幣種。");
    }
  }));
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
window.addEventListener("hashchange", () => render({ scrollToTop: true }));
window.addEventListener("popstate", () => render());
render({ scrollToTop: true });
