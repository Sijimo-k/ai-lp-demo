import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Workflow Studio｜定型業務をAIで自動化",
  description:
    "受注処理・データ転記・レポート作成などの定型業務をAIで自動化。作業時間を最大90%削減し、ヒューマンエラーをなくします。",
  openGraph: {
    title: "AI Workflow Studio｜定型業務をAIで自動化",
    description:
      "受注処理・データ転記・レポート作成などの定型業務をAIで自動化。作業時間を最大90%削減します。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
