"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import { fraunces, jetbrains } from "./fonts";

export interface IndexProject {
  title: string;
  image: string;
  type: string;
  date: string;
  slug: string;
  author: string;
}

interface Props {
  projects: IndexProject[];
  total: number;
}

export default function BackgroundIndex({ projects, total }: Props) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [seen, setSeen] = useState<Set<string>>(new Set());

  // Apenas os 15 backgrounds animados em destaque (type === "new")
  const items = useMemo(
    () =>
      projects
        .filter((p) => p.type === "new")
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
    [projects]
  );

  const activeIndex = Math.max(
    0,
    items.findIndex((p) => p.slug === activeSlug)
  );
  const active = items[activeIndex] ?? items[0];

  const markSeen = (...slugs: string[]) =>
    setSeen((prev) => {
      if (slugs.every((s) => prev.has(s))) return prev;
      const next = new Set(prev);
      slugs.forEach((s) => next.add(s));
      return next;
    });

  useEffect(() => {
    if (!items.length) return;
    markSeen(items[0].slug);
    const id = window.setTimeout(
      () => markSeen(...items.slice(1, 4).map((p) => p.slug)),
      600
    );
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items.length]);

  const select = (slug: string) => {
    setActiveSlug(slug);
    markSeen(slug);
  };

  const step = (delta: number) => {
    if (!items.length) return;
    const next = (activeIndex + delta + items.length) % items.length;
    select(items[next].slug);
  };

  return (
    <section className="w-full max-w-[1440px] mt-[10px]" aria-labelledby="index-title">
      <div className="flex flex-wrap items-end justify-between gap-16 mb-24">
        <div>
          <span className={`${jetbrains.className} block text-[11px] uppercase tracking-[0.14em] text-[#ff9d2e] mb-8`}>
            Animated Showcase · {items.length} animated backgrounds
          </span>
          <h2 id="index-title" className={`${fraunces.className} text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.03em]`}>
            The index
          </h2>
        </div>

        <Link
          href="/all_backgrounds"
          className="inline-flex items-center gap-[8px] px-[16px] py-[9px] rounded-full border border-stroke-1 bg-white/[.03] text-[13px] text-white/80 hover:border-white/30 hover:text-white transition-colors"
        >
          Browse all {total} backgrounds →
        </Link>
      </div>

      {/* Left: Live Preview Stage | Right: 15 Animated Backgrounds Grid */}
      <div className="grid lg:grid-cols-[1.12fr_1fr] gap-24 items-start">
        {active && (
          <div className="lg:sticky lg:top-[96px]">
            <div className="relative aspect-[16/11] rounded-24 overflow-hidden border border-stroke-1 bg-white/[.03]">
              {items.map(
                (p) =>
                  seen.has(p.slug) && (
                    <div
                      key={p.slug}
                      className={`absolute inset-0 transition-opacity duration-[400ms] ease-out ${
                        p.slug === active.slug ? "opacity-100" : "opacity-0 pointer-events-none"
                      }`}
                    >
                      <SafeImage
                        src={p.image}
                        alt={`${p.title} background preview`}
                        fill
                        quality={75}
                        sizes="(max-width: 1024px) 100vw, 52vw"
                        className="object-cover"
                      />
                    </div>
                  )
              )}

              {/* Top HUD: index position + prev/next */}
              <div className="absolute top-[14px] left-[14px] right-[14px] flex items-center justify-between">
                <span className={`${jetbrains.className} text-[11.5px] px-[11px] py-[5px] rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/85`}>
                  {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>

                <div className="flex items-center gap-[6px]">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous background"
                    className="w-[32px] h-[32px] rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/85 hover:bg-white hover:text-black transition-colors flex items-center justify-center text-[14px]"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next background"
                    className="w-[32px] h-[32px] rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white/85 hover:bg-white hover:text-black transition-colors flex items-center justify-center text-[14px]"
                  >
                    →
                  </button>
                </div>
              </div>

              {/* Bottom Glass Info Bar */}
              <div className="absolute left-[14px] right-[14px] bottom-[14px] flex items-center justify-between gap-12 px-[18px] py-[14px] rounded-out bg-black/60 backdrop-blur-[16px] border border-white/15">
                <div className="min-w-0">
                  <b className="block text-[20px] font-medium truncate">{active.title}</b>
                  <span className="text-[12.5px] text-white/65">
                    Animated · by {active.author}
                  </span>
                </div>
                <Link
                  href={`/projects/${active.slug}`}
                  className="shrink-0 px-16 py-[9px] rounded-[12px] bg-[#ff9d2e] text-black text-[13px] font-medium hover:bg-[#ffb057] transition-colors"
                >
                  Open →
                </Link>
              </div>
            </div>

            <div className="mt-12 flex items-center justify-between text-[12px] text-white/45">
              <span className={jetbrains.className}>/projects/{active.slug}</span>
              <span className={jetbrains.className}>Hover any tile to preview</span>
            </div>
          </div>
        )}

        {/* Right: 15 Animated Backgrounds Grid (3x5) */}
        <div className="rounded-24 border border-stroke-1 bg-white/[.02] p-[14px]">
          <div className="flex items-center justify-between px-[6px] pb-[12px] mb-[12px] border-b border-white/10">
            <span className="text-[13px] text-white/75 font-medium">
              {items.length} animated backgrounds
            </span>
            <Link
              href="/backgrounds/new/"
              className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e] hover:underline`}
            >
              View collection →
            </Link>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-[10px]">
            {items.map((p, i) => {
              const on = active?.slug === p.slug;
              return (
                <li
                  key={p.slug}
                  onMouseEnter={() => select(p.slug)}
                  onFocus={() => select(p.slug)}
                >
                  <Link
                    href={`/projects/${p.slug}`}
                    className={`group relative block aspect-[4/3] rounded-[12px] overflow-hidden border transition-all duration-200 ${
                      on
                        ? "border-[#ff9d2e] ring-1 ring-[#ff9d2e]/60 scale-[0.98]"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <SafeImage
                      src={p.image}
                      alt={p.title}
                      fill
                      loading={i < 9 ? "eager" : "lazy"}
                      quality={45}
                      sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 15vw"
                      className={`object-cover transition-transform duration-500 ${
                        on ? "scale-[1.06]" : "group-hover:scale-[1.05]"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                    <span
                      className={`${jetbrains.className} absolute top-[6px] left-[7px] text-[9.5px] px-[6px] py-[1px] rounded-full ${
                        on
                          ? "bg-[#ff9d2e] text-black font-medium"
                          : "bg-black/55 text-white/65"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="absolute bottom-[7px] left-[8px] right-[8px]">
                      <span
                        className={`block text-[12px] font-medium leading-tight truncate transition-colors ${
                          on ? "text-[#ff9d2e]" : "text-white"
                        }`}
                      >
                        {p.title}
                      </span>
                      <span className="block text-[10px] text-white/55 truncate">
                        by {p.author}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
