"use client";

import { useEffect, useState } from "react";

export default function TypingText({ phrases }: { phrases: string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[index];
    const delay = deleting ? 35 : text === current ? 1500 : 70;

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
        return;
      }
      setText(current.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases]);

  return (
    <span>
      {text}
      <span className="ml-0.5 inline-block w-[2px] h-[1em] translate-y-[3px] bg-purple-400 animate-pulse" />
    </span>
  );
}
