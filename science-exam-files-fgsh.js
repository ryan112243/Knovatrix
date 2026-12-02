// Taipei First Girls High School sample exam files.
(() => {
  const school = window.scienceClassExamCatalog?.["\u5317\u4e00\u5973\u4e2d\u79d1\u5b78\u73ed"];
  if (!school) return;
  const sample = (label, path) => ({ label, path });
  school.files = {
    107: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/107/107-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/107/107-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/107/107-natural-science.pdf")
    ],
    108: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/108/108-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/108/108-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/108/108-natural-science.pdf")
    ],
    109: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/109/109-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/109/109-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/109/109-natural-science.pdf")
    ],
    110: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/110/110-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/110/110-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/110/110-natural-science.pdf")
    ],
    111: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/111/111-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/111/111-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/111/111-natural-science.pdf")
    ],
    112: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/112/112-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/112/112-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/112/112-natural-science.pdf")
    ],
    113: [
      sample("\u8a9e\u6587\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/113/113-language.pdf"),
      sample("\u6578\u5b78\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/113/113-math.pdf"),
      sample("\u81ea\u7136\u79d1\u7bc4\u4f8b\u8a66\u984c", "files/science-class/fgsh/113/113-natural-science.pdf")
    ]
  };
  school.archiveYears = Array.from({ length: 16 }, (_, index) => 115 - index);
  school.note = "\u6821\u65b9\u516c\u958b\u7684\u662f\u7bc4\u4f8b\u8a66\u984c\uff0c\u4e0d\u662f\u6b63\u5f0f\u6b77\u5c46\u8003\u984c\uff1b\u672c\u7ad9\u6536\u9304 107\uff5e113 \u5b78\u5e74\u5ea6\u672c\u5730 PDF\u3002";

// Completed Taipei First Girls High School science-class preliminary explanations.
for (const [year, subject, slug] of [
  ["107", "化學", "chemistry"],
  ["107", "生物", "biology"],
  ["107", "物理", "physics"],
  ["107", "數學", "math"],
  ["108", "化學", "chemistry"],
  ["108", "生物", "biology"],
  ["108", "物理", "physics"],
  ["108", "數學", "math"],
  ["109", "化學", "chemistry"],
  ["109", "生物", "biology"],
  ["109", "物理", "physics"],
  ["109", "數學", "math"],
  ["110", "化學", "chemistry"],
  ["110", "生物", "biology"],
  ["110", "物理", "physics"],
  ["110", "數學", "math"],
  ["111", "化學", "chemistry"],
  ["111", "生物", "biology"],
  ["111", "物理", "physics"],
  ["111", "數學", "math"],
  ["112", "化學", "chemistry"],
  ["112", "生物", "biology"],
  ["112", "物理", "physics"],
  ["112", "數學", "math"],
  ["113", "化學", "chemistry"],
  ["113", "生物", "biology"],
  ["113", "物理", "physics"],
  ["113", "數學", "math"]
]) {
  school.files[year] ||= [];
  school.files[year].push({
    label: `${subject}初試詳解（Word）`,
    path: `files/science-class/fgsh/solutions/${year}/${year}-fgsh-${slug}-solution.docx`,
    type: "solution"
  });
}
})();