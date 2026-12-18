"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { fraunces, jetbrains } from "./fonts";

const Skeleton = () => (
  <div className="h-[520px] rounded-24 border border-stroke-1 bg-white/[.02] animate-pulse" aria-hidden="true" />
);

const DarkShadersStudio = dynamic(
  () => import("@/app/components/DarkShaders/DarkShadersStudio"),
  { ssr: false, loading: Skeleton }
);

export default function DarkShadersSection() {
  const [armed, setArmed] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setArmed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="dark-shaders"
      ref={ref}
      className="w-full max-w-[1440px] mt-[96px] scroll-mt-[24px]"
      aria-labelledby="dark-shaders-title"
    >
      <div className="flex flex-wrap items-end justify-between gap-16 mb-24">
        <div>
          <span className={`${jetbrains.className} block text-[11px] uppercase tracking-[0.14em] text-[#ff9d2e] mb-8`}>
            Native WebGL &amp; Canvas 2D · Zero Dependencies · 60fps
          </span>
          <h2
            id="dark-shaders-title"
            className={`${fraunces.className} text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.03em]`}
          >
            Dark shaders
          </h2>
        </div>

        <Link
          href="/dark-shaders"
          className="inline-flex items-center gap-[8px] px-[16px] py-[9px] rounded-full border border-[#ff9d2e]/35 bg-[#ff9d2e]/[0.07] text-[13px] font-medium text-[#ff9d2e] hover:bg-[#ff9d2e] hover:text-black transition-colors"
        >
          Open full studio ↗
        </Link>
      </div>

      <div className="rounded-24 border border-[#ff9d2e]/25 bg-black/55 backdrop-blur-xl p-[18px] sm:p-24 shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        {armed ? <DarkShadersStudio /> : <Skeleton />}
      </div>
    </section>
  );
}
