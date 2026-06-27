export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 text-sm font-bold text-white">
            AI
          </span>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            AI Workflow Studio
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
          <a href="#problems" className="hover:text-slate-900">
            課題
          </a>
          <a href="#solutions" className="hover:text-slate-900">
            解決策
          </a>
          <a href="#effects" className="hover:text-slate-900">
            導入効果
          </a>
        </nav>
        <a
          href="#contact"
          className="rounded-full bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
        >
          お問い合わせ
        </a>
      </div>
    </header>
  );
}
