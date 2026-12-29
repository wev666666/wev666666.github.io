/* 汇总题库、章节信息，供页面直接以 file:// 方式打开使用 */
(function () {
  const chapters = [
    { id: 1, name: "C 语言概述", short: "概述" },
    { id: 2, name: "数据类型、运算符与表达式", short: "数据类型" },
    { id: 3, name: "顺序结构", short: "顺序结构" },
    { id: 4, name: "选择结构", short: "选择结构" },
    { id: 5, name: "循环结构", short: "循环结构" },
    { id: 6, name: "数组", short: "数组" },
    { id: 7, name: "函数", short: "函数" },
    { id: 8, name: "指针", short: "指针" },
    { id: 9, name: "结构体与共用体", short: "结构体" },
    { id: 10, name: "文件", short: "文件" }
  ];

  const choice = (window.QUIZ_CHOICE || []).map((q) => ({
    ...q,
    type: "choice",
    typeLabel: "选择题"
  }));
  const fill = (window.QUIZ_FILL || []).map((q) => ({
    ...q,
    type: "fill",
    typeLabel: "填空题"
  }));

  const questions = [...choice, ...fill].sort((a, b) => {
    if (a.chapter !== b.chapter) return a.chapter - b.chapter;
    if (a.type !== b.type) return a.type === "choice" ? -1 : 1;
    return a.number - b.number;
  });

  const chapterMap = Object.fromEntries(chapters.map((c) => [c.id, c]));

  window.QUIZ_DATA = {
    meta: {
      title: "C 语言刷题室",
      source: ["模拟题-选择题-含答案.pdf", "模拟题-填空题-含答案.pdf"],
      updatedAt: "2026-12-27",
      total: questions.length,
      choiceCount: choice.length,
      fillCount: fill.length
    },
    chapters,
    chapterMap,
    questions,
    byId: Object.fromEntries(questions.map((q) => [q.id, q]))
  };
})();
