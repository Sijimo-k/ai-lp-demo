const solutions = [
  {
    step: "01",
    title: "AI導入・要件整理",
    description:
      "現状の業務フローをヒアリングし、自動化できる工程を切り分け。AIが得意な部分から無理なく導入します。",
    points: ["業務フロー可視化", "自動化範囲の設計", "スモールスタート対応"],
  },
  {
    step: "02",
    title: "業務自動化",
    description:
      "複数フォーマットのデータ統合・抽出・帳票出力を自動化。人手を介さず、決まった処理を正確に繰り返します。",
    points: ["データ統合・正規化", "条件抽出・仕分け", "Excel / CSV 自動生成"],
  },
  {
    step: "03",
    title: "レポート生成",
    description:
      "処理結果を自動でレポート化。顧客向けの連絡文面や社内向け集計も、テンプレートから自動作成します。",
    points: ["定型文面の自動生成", "集計レポート出力", "送信前チェック支援"],
  },
];

export function Solutions() {
  return (
    <section
      id="solutions"
      className="bg-gradient-to-b from-slate-50 to-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Solutions
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            AI Workflow Studio ができること
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            導入から運用まで。3つのステップで定型業務を自動化します。
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {solutions.map((s) => (
            <div
              key={s.step}
              className="relative rounded-2xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-5xl font-extrabold text-transparent">
                {s.step}
              </span>
              <h3 className="mt-4 text-xl font-bold text-slate-900">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                {s.description}
              </p>
              <ul className="mt-5 space-y-2">
                {s.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <svg
                      className="h-4 w-4 flex-none text-indigo-500"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0L3.3 9.7a1 1 0 011.4-1.4l3.3 3.3 6.8-6.8a1 1 0 011.4 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
