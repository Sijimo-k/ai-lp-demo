"use client";

import { useState } from "react";

type Status = "idle" | "submitted";

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // デモサイトのため実送信は行わず、完了表示のみ
    setStatus("submitted");
  }

  return (
    <section id="contact" className="bg-slate-900 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-sky-400">
            Contact
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white md:text-4xl">
            まずはお気軽にご相談ください
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            業務内容をお伺いし、自動化できる工程をご提案します。
          </p>
        </div>

        <div className="mt-12 rounded-2xl bg-white p-8 shadow-xl md:p-10">
          {status === "submitted" ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50">
                <svg
                  className="h-8 w-8 text-emerald-500"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.5}
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="mt-5 text-xl font-bold text-slate-900">
                送信が完了しました
              </h3>
              <p className="mt-2 text-slate-600">
                お問い合わせありがとうございます。<br />
                （※ デモサイトのため実際の送信は行われません）
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 text-sm font-semibold text-indigo-600 hover:underline"
              >
                フォームに戻る
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <Field label="お名前" htmlFor="name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="山田 太郎"
                    className={inputClass}
                  />
                </Field>
                <Field label="会社名" htmlFor="company">
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="株式会社サンプル"
                    className={inputClass}
                  />
                </Field>
              </div>
              <Field label="メールアドレス" htmlFor="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="example@company.co.jp"
                  className={inputClass}
                />
              </Field>
              <Field label="ご相談内容" htmlFor="message">
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="自動化したい業務についてお書きください。"
                  className={inputClass}
                />
              </Field>
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-sky-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg transition hover:opacity-90"
              >
                送信する
              </button>
              <p className="text-center text-xs text-slate-400">
                ※ 本フォームはデモです。入力内容は送信・保存されません。
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
