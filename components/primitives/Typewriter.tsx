"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function Typewriter({ words, className = "" }: { words: string[]; className?: string }) {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce) return;
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (!deleting) {
      if (text === word) timeout = setTimeout(() => setDeleting(true), 1800);
      else timeout = setTimeout(() => setText(word.slice(0, text.length + 1)), 75);
    } else if (text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      }, 300);
    } else {
      timeout = setTimeout(() => setText(text.slice(0, -1)), 35);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, reduce]);

  if (reduce) return <span className={className}>{words[0]}</span>;

  return (
    <span className={className}>
      <span aria-live="polite">{text}</span>
      <span className="caret" aria-hidden="true" />
    </span>
  );
}
