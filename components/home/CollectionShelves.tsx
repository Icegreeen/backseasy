"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SafeImage from "@/components/SafeImage";
import { fraunces, jetbrains } from "./fonts";
import type { IndexProject } from "./BackgroundIndex";

const LIVE_TOOLS = [
  { href: "/dark-shaders", img: "/star.png", title: "Dark Shaders (32)" },
  { href: "/gargantua-black-hole", img: "/nebula2.png", title: "Gargantua Black Hole" },
  { href: "/glass-effect", img: "/cubo.png", title: "Frosted Glass" },
  { href: "/nebula-effect", img: "/nebula1.png", title: "Nebula Spin" },
];

interface Props {
  projects: IndexProject[];
  categories: { type: string; label: string }[];
  total: number;
}

const INITIAL_SHELVES = 4;

function CategoryShelf({
  label,
  items,
  onFocus,
}: {
  label: string;
  items: IndexProject[];
  onFocus: () => void;
}) {
  const railRef = useRef<HTMLUListElement>(null);

  const scrollRail = (dir: number) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.72), behavior: "smooth" });
  };

  return (
    <div className="border-t border-white/10 pt-24">
      <div className="flex items-center justify-between gap-12 mb-16">
        <div className="flex items-baseline gap-12">
          <h3 className="text-[22px] font-medium tracking-[-0.02em] text-white">{label}</h3>
          <span className={`${jetbrains.className} text-[11.5px] text-white/45`}>
            {items.length} {items.length === 1 ? "background" : "backgrounds"}
          </span>
        </div>

        <div className="flex items-center gap-[8px]">
          <button
            type="button"
            onClick={onFocus}
            className="text-[12.5px] text-white/60 hover:text-[#ff9d2e] transition-colors mr-8"
          >
            View all →
          </button>
          <button
            type="button"
            onClick={() => scrollRail(-1)}
            aria-label={`Scroll ${label} left`}
            className="w-[30px] h-[30px] rounded-full border border-stroke-1 bg-white/[.03] text-white/75 hover:border-white/30 hover:text-white transition-colors flex items-center justify-center text-[13px]"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => scrollRail(1)}
            aria-label={`Scroll ${label} right`}
            className="w-[30px] h-[30px] rounded-full border border-stroke-1 bg-white/[.03] text-white/75 hover:border-white/30 hover:text-white transition-colors flex items-center justify-center text-[13px]"
          >
            →
          </button>
        </div>
      </div>

      <ul
        ref={railRef}
        className="flex gap-12 overflow-x-auto pb-8 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((p, idx) => (
          <li
            key={p.slug}
            className="snap-start shrink-0 w-[235px] sm:w-[270px] lg:w-[295px]"
          >
            <Link
              href={`/projects/${p.slug}`}
              className="group relative block aspect-[16/10] rounded-out overflow-hidden border border-stroke-1 bg-white/[.03] hover:border-[#ff9d2e]/55 hover:-translate-y-[2px] transition-all duration-200"
            >
              <SafeImage
                src={p.image}
                alt={`${p.title} background preview`}
                fill
                loading={idx < 4 ? "eager" : "lazy"}
                quality={55}
                sizes="300px"
                className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.07]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
              <div className="absolute bottom-[10px] left-[12px] right-[12px] flex items-end justify-between gap-8">
                <div className="min-w-0">
                  <b className="block text-[14.5px] font-medium text-white group-hover:text-[#ff9d2e] transition-colors truncate">
                    {p.title}
                  </b>
                  <span className="block text-[11px] text-white/55 truncate">
                    by {p.author}
                  </span>
                </div>
                <span className={`${jetbrains.className} text-[10px] text-white/45 shrink-0`}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CollectionShelves({ projects, categories, total }: Props) {
  const [category, setCategory] = useState("all");
  const [showAllShelves, setShowAllShelves] = useState(false);

  const grouped = useMemo(() => {
    return categories
      .map((c) => ({
        ...c,
        items: projects
          .filter((p) => p.type === c.type)
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
      }))
      .filter((g) => g.items.length > 0);
  }, [projects, categories]);

  const focusedGroup = grouped.find((g) => g.type === category);
  const visibleShelves = showAllShelves ? grouped : grouped.slice(0, INITIAL_SHELVES);

  return (
    <section className="w-full max-w-[1440px] mt-[86px]" aria-labelledby="collections-title">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-16 mb-24">
        <div>
          <span className={`${jetbrains.className} block text-[11px] uppercase tracking-[0.14em] text-[#ff9d2e] mb-8`}>
            Curated Collections · {total} backgrounds across {grouped.length} styles
          </span>
          <h2 id="collections-title" className={`${fraunces.className} text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.03em]`}>
            All collections
          </h2>
        </div>

        <Link
          href="/all_backgrounds"
          className="inline-flex items-center gap-[8px] px-[16px] py-[9px] rounded-full border border-stroke-1 bg-white/[.03] text-[13px] text-white/80 hover:border-white/30 hover:text-white transition-colors"
        >
          Explore all {total} backgrounds →
        </Link>
      </div>

      {/* Category tabs */}
      <div className="flex flex-wrap gap-[8px] mb-24" role="group" aria-label="Filter by collection">
        <button
          type="button"
          aria-pressed={category === "all"}
          onClick={() => setCategory("all")}
          className={`inline-flex items-center gap-[7px] px-[14px] py-[7px] rounded-full border text-[13px] transition-all duration-200 ${category === "all"
            ? "bg-white text-black border-white font-medium"
            : "border-stroke-1 text-white/70 hover:text-white hover:border-white/25"
            }`}
        >
          <span>All collections</span>
          <span className={`${jetbrains.className} text-[10.5px] ${category === "all" ? "text-black/60" : "text-white/40"}`}>
            {total}
          </span>
        </button>

        {grouped.map((g) => {
          const on = category === g.type;
          return (
            <button
              key={g.type}
              type="button"
              aria-pressed={on}
              onClick={() => setCategory(g.type)}
              className={`inline-flex items-center gap-[7px] px-[13px] py-[7px] rounded-full border text-[13px] transition-all duration-200 ${on
                ? "bg-white text-black border-white font-medium"
                : "border-stroke-1 text-white/70 hover:text-white hover:border-white/25"
                }`}
            >
              <span>{g.label}</span>
              <span className={`${jetbrains.className} text-[10.5px] ${on ? "text-black/60" : "text-white/40"}`}>
                {g.items.length}
              </span>
            </button>
          );
        })}
      </div>

      {/* Mode 1: All collections as horizontal curated shelves */}
      {category === "all" ? (
        <div className="space-y-24 animate-[fadeUp_0.35s_ease]">
          {visibleShelves.map((g) => (
            <CategoryShelf
              key={g.type}
              label={g.label}
              items={g.items}
              onFocus={() => setCategory(g.type)}
            />
          ))}

          {grouped.length > INITIAL_SHELVES && (
            <div className="pt-18 border-t border-white/10 flex flex-wrap items-center justify-between gap-12">
              <span className={`${jetbrains.className} text-[12px] text-white/45`}>
                Showing {visibleShelves.length} of {grouped.length} collections
              </span>
            </div>
          )}
        </div>
      ) : focusedGroup ? (
        /* Mode 2: Focused single collection grid */
        <div key={focusedGroup.type} className="animate-[fadeUp_0.35s_ease]">
          <div className="flex items-center justify-between mb-16 pb-12 border-b border-white/10">
            <div className="flex items-baseline gap-12">
              <h3 className="text-[24px] font-medium">{focusedGroup.label}</h3>
              <span className={`${jetbrains.className} text-[12px] text-white/50`}>
                {focusedGroup.items.length} backgrounds
              </span>
            </div>
            <button
              type="button"
              onClick={() => setCategory("all")}
              className="text-[13px] text-white/65 hover:text-white transition-colors"
            >
              ← Back to all collections
            </button>
          </div>

          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-12">
            {focusedGroup.items.map((p, i) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="group relative block aspect-[16/10] rounded-out overflow-hidden border border-stroke-1 bg-white/[.03] hover:border-[#ff9d2e]/55 hover:-translate-y-[2px] transition-all duration-200"
                >
                  <SafeImage
                    src={p.image}
                    alt={`${p.title} background preview`}
                    fill
                    loading={i < 8 ? "eager" : "lazy"}
                    quality={55}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-[600ms] group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                  <div className="absolute bottom-[10px] left-[12px] right-[12px]">
                    <b className="block text-[15px] font-medium text-white group-hover:text-[#ff9d2e] transition-colors truncate">
                      {p.title}
                    </b>
                    <span className="block text-[11.5px] text-white/55 truncate">by {p.author}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Live Tools Amber Bar */}
      <div className="mt-32 flex flex-wrap items-center justify-between gap-12 rounded-out border border-[#ff9d2e]/30 bg-[#ff9d2e]/[0.06] backdrop-blur-md px-16 py-[11px]">
        <div className="flex flex-wrap items-center gap-[10px]">
          <span className="inline-flex items-center gap-[8px] mr-[4px]">
            <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#ff9d2e]" />
            <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.1em] text-[#ff9d2e]`}>
              Live Tools
            </span>
          </span>

          {LIVE_TOOLS.map((t) => (
            <Link
              key={t.title}
              href={t.href}
              className="group inline-flex items-center gap-[8px] pl-[8px] pr-[12px] py-[5px] rounded-full border border-white/10 bg-black/45 hover:border-[#ff9d2e]/60 hover:bg-black/70 transition-all duration-150"
            >
              <Image src={t.img} alt="" width={18} height={18} className="h-[18px] w-[18px] object-contain" />
              <span className="text-[12.5px] font-medium text-white/90 group-hover:text-[#ff9d2e] transition-colors">
                {t.title}
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="https://buymeacoffee.com/icegreen"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-[8px] px-[13px] py-[6px] rounded-full border border-[#ff9d2e]/40 bg-[#ff9d2e]/15 text-[12px] font-medium text-[#ff9d2e] hover:bg-[#ff9d2e] hover:text-black transition-colors"
        >
          <Image src="/icons/coffee2.svg" alt="" width={15} height={15} className="h-[15px] w-[15px] object-contain" />
          <span>Support the project ↗</span>
        </Link>
      </div>
    </section>
  );
}
