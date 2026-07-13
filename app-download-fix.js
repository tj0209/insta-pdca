// app.js の後に読み込んでください。
// 「テキスト形式で保存」を、クリップボードコピーではなく
// UTF-8（BOM付き）のTSVファイルのダウンロードに変更します。
window.copyNextQuestAsTsv = function copyNextQuestAsTsv() {
  const q = collectEditedNextQuest();
  const headers = [
    '総合達成率', '今回の投稿結果', '最優先指標', '数値上の根拠',
    '原因仮説', '次回変更する要素', '変えずに残す要素',
    '制作チェックリスト', 'CTA', '今回実績', '次回目標',
    '補助指標', '確認タイミング', '成功条件', '学生の最終仮説'
  ];
  const row = [
    `${lastQuest.overall.toFixed(1)}％`,
    resultText('／'),
    metricLabel(q.primaryMetric),
    q.evidence,
    q.causeHypothesis,
    q.oneChange,
    q.keepConditions.join('、'),
    q.productionPlan.join('／'),
    q.cta,
    q.currentValue,
    q.targetText,
    q.guardMetric,
    q.checkTiming,
    q.successText,
    q.editableHypothesis
  ];

  // セル内のタブ・改行・二重引用符を壊さないTSV形式にします。
  const escapeTsv = value => {
    const text = String(value ?? '');
    return /[\t\r\n"]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const content = [headers, row]
    .map(values => values.map(escapeTsv).join('\t'))
    .join('\r\n');

  // BOMを付けることで、Excelで開いた場合の日本語文字化けも防ぎます。
  const blob = new Blob(['\uFEFF', content], {
    type: 'text/tab-separated-values;charset=utf-8'
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const date = new Date();
  const stamp = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0')
  ].join('');

  link.href = url;
  link.download = `sns-quest-result-${stamp}.tsv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('テキストファイルを保存しました');
};
