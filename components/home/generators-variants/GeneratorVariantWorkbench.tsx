"use client";

import Image from "next/image";
import Link from "next/link";
import { fraunces, jetbrains } from "../fonts";
import type { Generator } from "../data";

export interface GeneratorMeta extends Generator {
  img: string;
  tag: string;
  accent: string;
}

interface Props {
  generators: GeneratorMeta[];
  activeId: string;
  onSelect: (id: string) => void;
  renderPanel: (id: string) => React.ReactNode;
}

export default function GeneratorVariantWorkbench({
  generators,
  activeId,
  onSelect,
  renderPanel,
}: Props) {
  const active = generators.find((g) => g.id === activeId) ?? generators[0];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-16 mb-24">
        <div>
          <span className={`${jetbrains.className} block text-[11px] uppercase tracking-[0.14em] text-[#ff9d2e] mb-8`}>
            Interactive Studio · {generators.length} live generators
          </span>
          <h2 id="generators-title" className={`${fraunces.className} text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.03em]`}>
            Make your own
          </h2>
        </div>

        <span className={`${jetbrains.className} inline-flex items-center gap-[8px] px-[14px] py-[7px] rounded-full border border-[#ff9d2e]/30 bg-[#ff9d2e]/[0.06] text-[11.5px] text-[#ff9d2e]`}>
          <span className="inline-block w-[7px] h-[7px] rounded-full bg-[#ff9d2e]" />
          Customize live · copy CSS/HTML
        </span>
      </div>

      {/* Unified Studio Workbench Frame */}
      <div className="grid lg:grid-cols-[310px_1fr] rounded-24 border border-[#ff9d2e]/25 bg-black/55 backdrop-blur-xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
        {/* Left Studio Dock */}
        <aside className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 bg-white/[.015] p-16">
          <div>
            <p className={`${jetbrains.className} text-[10.5px] uppercase tracking-[0.14em] text-white/40 px-[6px] mb-12`}>
              Select generator
            </p>
            <div className="grid sm:grid-cols-3 lg:grid-cols-1 gap-[10px]" role="tablist" aria-label="Generators">
              {generators.map((g, i) => {
                const on = g.id === active.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => onSelect(g.id)}
                    className={`group flex items-center gap-12 p-[12px] rounded-out border text-left transition-all duration-200 ${
                      on
                        ? "border-[#ff9d2e]/50 bg-[#ff9d2e]/[0.1] shadow-[0_0_24px_rgba(255,157,46,0.1)]"
                        : "border-white/[0.06] bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                    }`}
                  >
                    <div
                      className={`relative flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-[12px] border ${
                        on ? "border-[#ff9d2e]/40 bg-black/60" : "border-white/10 bg-black/40"
                      }`}
                    >
                      <Image src={g.img} alt="" width={28} height={28} className="h-[28px] w-[28px] object-contain" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-6">
                        <span className={`text-[15px] font-medium truncate ${on ? "text-[#ff9d2e]" : "text-white"}`}>
                          {g.label}
                        </span>
                        <span className={`${jetbrains.className} text-[10px] ${on ? "text-[#ff9d2e]/80" : "text-white/35"}`}>
                          0{i + 1}
                        </span>
                      </div>
                      <p className="text-[12px] text-white/50 line-clamp-2 mt-[2px] leading-[1.35]">
                        {g.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {active.href && (
            <div className="mt-16 pt-16 border-t border-white/10">
              <Link
                href={active.href}
                className="flex items-center justify-between w-full px-16 py-[11px] rounded-[12px] bg-[#ff9d2e] text-black text-[13px] font-medium hover:bg-[#ffb057] transition-colors"
              >
                <span>Open {active.label}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          )}
        </aside>

        {/* Right Live Canvas */}
        <div className="min-w-0 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-12 px-[20px] py-[13px] border-b border-white/10 bg-[#ff9d2e]/[0.04]">
            <div className="flex items-center gap-[10px]">
              <span className="h-[8px] w-[8px] rounded-full bg-[#ff9d2e]" aria-hidden="true" />
              <span className="text-[13.5px] font-medium text-white">{active.label}</span>
              <span className={`${jetbrains.className} hidden sm:inline text-[11px] px-[8px] py-[2px] rounded-full border border-white/10 bg-black/40 text-white/55`}>
                {active.tag}
              </span>
            </div>
            {active.href && (
              <Link
                href={active.href}
                className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e] hover:underline`}
              >
                Full screen ↗
              </Link>
            )}
          </div>

          <div className="p-[18px] min-h-[500px] overflow-x-auto bg-black/25">
            {renderPanel(active.id)}
          </div>
        </div>
      </div>
    </div>
  );
}
