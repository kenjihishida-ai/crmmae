import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>
        <header className="border-b bg-white">
          <div className="mx-auto flex max-w-7xl items-center gap-6 px-6 py-4">
            <h1 className="font-semibold">Corporate Targeting Hub</h1>
            <nav className="flex gap-4 text-sm text-slate-600">
              <Link href="/companies">企業一覧</Link>
              <Link href="/lists">リスト作成</Link>
              <Link href="/settings">設定/更新履歴</Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-6">{children}</main>
      </body>
    </html>
  );
}
