export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white"
    >
      {/* 背景の装飾 */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-sky-200/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700">
            <span className="h-2 w-2 rounded-full bg-indigo-500" />
            AIによる業務自動化サービス
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-5xl">
            定型業務を
            <span className="bg-gradient-to-r from-indigo-600 to-sky-500 bg-clip-text text-transparent">
              AIで自動化
            </span>
            。
            <br />
            作業時間を最大90%削減
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            受注処理・データ転記・レポート作成などの繰り返し作業をAIが代行。
            作業時間を最大90%削減し、ヒューマンエラーをゼロに近づけます。
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-90"
            >
              無料で相談する
            </a>
            <a
              href="#solutions"
              className="rounded-full border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-400"
            >
              自動化の例
            </a>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            ※ 本ページはポートフォリオ用のデモサイトです。
          </p>
        </div>

        {/* ヒーロー右側のビジュアル（Before / After） */}
        <div className="relative">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-sm font-semibold text-slate-500">
                受注処理にかかる時間
              </span>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600">
                -90%
              </span>
            </div>
            <div className="mt-6 space-y-5">
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">Before（手作業）</span>
                  <span className="text-slate-500">1件 5分</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100">
                  <div className="h-3 w-full rounded-full bg-gradient-to-r from-red-500 to-orange-400" />
                </div>
              </div>
              <div>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="font-medium text-slate-700">After（AI自動化）</span>
                  <span className="text-indigo-600">1件 30秒</span>
                </div>
                <div className="h-3 w-full rounded-full bg-slate-100">
                  <div className="h-3 w-[10%] rounded-full bg-gradient-to-r from-indigo-500 to-sky-400" />
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-3 text-center">
              {[
                { label: "受注統合", icon: "📥" },
                { label: "対象抽出", icon: "🔎" },
                { label: "帳票出力", icon: "📄" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-slate-50 px-2 py-3 text-xs font-medium text-slate-600"
                >
                  <div className="text-lg">{s.icon}</div>
                  {s.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
