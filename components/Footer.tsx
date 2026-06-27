export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400 text-sm font-bold text-white">
            AI
          </span>
          <span className="font-bold text-slate-900">AI Workflow Studio</span>
        </div>
        <p className="text-sm text-slate-500">
          ポートフォリオ用デモサイト ・ © 2026 AI Workflow Studio (Demo)
        </p>
      </div>
    </footer>
  );
}
