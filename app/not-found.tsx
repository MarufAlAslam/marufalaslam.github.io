import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-7xl font-bold text-gradient">404</p>
      <p className="font-mono text-sm text-zinc-400">Page not found · Seite nicht gefunden</p>
      <div className="flex gap-4 text-sm">
        <Link href="/en/" className="underline underline-offset-4">English</Link>
        <Link href="/de/" className="underline underline-offset-4">Deutsch</Link>
      </div>
    </main>
  );
}
