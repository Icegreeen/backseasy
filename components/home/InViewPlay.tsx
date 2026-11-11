"use client";

import { useEffect, useRef, useState } from "react";

/** Wrapper que só adiciona `is-playing` quando o elemento entra na tela (dispara animações CSS no momento certo). */
export default function InViewPlay({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setPlaying(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => setPlaying(entry.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className={`${className} ${playing ? "is-playing" : ""}`}>
      {children}
    </div>
  );
}
