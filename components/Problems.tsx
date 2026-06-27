const problems = [
  {
    icon: "⌨️",
    title: "手入力が多い",
    description:
      "複数システムへの同じデータの打ち込み。単純作業に時間が奪われ、本来の業務が後回しになります。",
  },
  {
    icon: "⚠️",
    title: "転記ミスが発生する",
    description:
      "CSVやExcelの手作業コピーで起きる入力ミス。発見が遅れるほど手戻りコストが膨らみます。",
  },
  {
    icon: "🔒",
    title: "業務が属人化している",
    description:
      "「この作業はあの人しかできない」状態。担当者の不在や退職が業務停止リスクになります。",
  },
];

export function Problems() {
  return (
    <section id="problems" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Problems
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            こんな課題、ありませんか？
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            多くの現場が、繰り返しの定型業務に貴重な時間を奪われています。
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {problems.map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-slate-200 bg-slate-50/50 p-8 transition hover:border-indigo-200 hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">
                {p.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
