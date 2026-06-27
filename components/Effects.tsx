const stats = [
  {
    value: "90",
    unit: "%",
    label: "作業時間を削減",
    description: "受注処理 1件あたり 5分 → 30秒",
  },
  {
    value: "0",
    unit: "件",
    label: "転記ミスを目指す",
    description: "自動処理で人的入力ミスを排除",
  },
  {
    value: "1/3",
    unit: "",
    label: "運用コストを圧縮",
    description: "定型業務の人件費を大幅に削減",
  },
];

export function Effects() {
  return (
    <section id="effects" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Results
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            導入で得られる効果
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            定型業務の自動化は、時間・品質・コストの3方向で効果を生みます。
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl bg-gradient-to-br from-indigo-600 to-sky-500 p-8 text-white shadow-lg"
            >
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-extrabold tracking-tight">
                  {s.value}
                </span>
                <span className="text-2xl font-bold">{s.unit}</span>
              </div>
              <h3 className="mt-4 text-lg font-bold">{s.label}</h3>
              <p className="mt-2 text-sm text-indigo-100">{s.description}</p>
            </div>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-slate-400">
          ※ 数値はデモ用の想定値です。実際の効果は業務内容により異なります。
        </p>
      </div>
    </section>
  );
}
