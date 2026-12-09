"use client";

import Link from "next/link";
import { useEffect } from "react";

// Root has no content of its own: send visitors to their browser's language.
export default function RootRedirect() {
  useEffect(() => {
    const prefersGerman = navigator.languages?.some((l) => l.toLowerCase().startsWith("de"));
    window.location.replace(prefersGerman ? "/de/" : "/en/");
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center gap-4 font-mono text-sm text-zinc-400">
      <Link href="/en/" className="text-white underline underline-offset-4">English</Link>
      <span aria-hidden>/</span>
      <Link href="/de/" className="text-white underline underline-offset-4">Deutsch</Link>
    </main>
  );
}
