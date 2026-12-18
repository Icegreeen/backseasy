"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { fraunces, jetbrains } from "../fonts";
import type { GeneratorMeta } from "./GeneratorVariantWorkbench";

interface Props {
  generators: GeneratorMeta[];
  activeId: string;
  onSelect: (id: string) => void;
  renderPanel: (id: string) => React.ReactNode;
}

export default function GeneratorVariantShowcase({
  generators,
  onSelect,
  renderPanel,
}: Props) {
  const [modalId, setModalId] = useState<string | null>(null);

  const blackhole = generators.find((g) => g.id === "blackhole") ?? generators[0];
  const others = generators.filter((g) => g.id !== blackhole.id);
  const modalGen = generators.find((g) => g.id === modalId);

  const openModal = (id: string) => {
    onSelect(id);
    setModalId(id);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-16 mb-24">
        <div>
          <span className={`${jetbrains.className} block text-[11px] uppercase tracking-[0.14em] text-[#ff9d2e] mb-8`}>
            Dedicated Generators · Zero clutter on home
          </span>
          <h2 id="generators-title" className={`${fraunces.className} text-[clamp(32px,4vw,52px)] leading-none tracking-[-0.03em]`}>
            Make your own
          </h2>
        </div>
        <p className="text-[14px] text-white/55 max-w-[400px]">
          Launch any generator in full screen for the best editing experience — or open a quick studio overlay right here.
        </p>
      </div>

      {/* Bento Showcase: Featured Black Hole (left) + 2 Stacked Visual Cards (right) */}
      <div className="grid lg:grid-cols-[1.25fr_1fr] gap-16">
        {/* Featured Hero Card: Black Hole */}
        <div className="group relative isolate flex flex-col justify-between overflow-hidden rounded-24 border border-[#ff9d2e]/35 bg-gradient-to-br from-[#ff9d2e]/[0.12] via-black/75 to-black/90 p-[28px] min-h-[360px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-[30px] -top-[20px] w-[300px] h-[300px] opacity-80 group-hover:scale-105 transition-transform duration-500"
          >
            <Image
              src={blackhole.img}
              alt=""
              fill
              sizes="300px"
              className="object-contain"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

          <div className="relative flex items-center gap-[10px]">
            <span className="h-[7px] w-[7px] rounded-full bg-[#ff9d2e]" />
            <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.14em] text-[#ff9d2e]`}>
              Featured Studio · {blackhole.tag}
            </span>
          </div>

          <div className="relative mt-[120px] max-w-[440px]">
            <h3 className={`${fraunces.className} text-[clamp(28px,3.2vw,42px)] leading-[1.05] tracking-[-0.03em] text-white`}>
              {blackhole.label}
            </h3>
            <p className="text-[14.5px] text-white/65 mt-[10px] leading-[1.5]">
              {blackhole.desc}
            </p>

            <div className="mt-24 flex flex-wrap items-center gap-12">
              {blackhole.href && (
                <Link
                  href={blackhole.href}
                  className="inline-flex items-center gap-[8px] px-[18px] py-[10px] rounded-[12px] bg-[#ff9d2e] text-black text-[13.5px] font-medium hover:bg-[#ffb057] transition-colors"
                >
                  <span>Open studio</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => openModal(blackhole.id)}
                className="inline-flex items-center gap-[8px] px-[16px] py-[10px] rounded-[12px] border border-white/15 bg-black/50 text-[13px] text-white/85 hover:border-[#ff9d2e]/50 hover:text-[#ff9d2e] transition-colors"
              >
                Quick try here
              </button>
            </div>
          </div>
        </div>

        {/* Right Stack: Frosted Glass + Nebula Spin */}
        <div className="grid gap-16">
          {others.map((g, idx) => (
            <div
              key={g.id}
              className="group relative isolate flex items-center justify-between gap-16 overflow-hidden rounded-24 border border-stroke-1 bg-white/[.025] p-[24px] hover:border-[#ff9d2e]/45 hover:bg-[#ff9d2e]/[0.04] transition-all duration-200"
            >
              <div className="relative min-w-0 flex-1">
                <span className={`${jetbrains.className} text-[10.5px] uppercase tracking-[0.12em] text-white/45`}>
                  0{idx + 2} · {g.tag}
                </span>
                <h3 className="text-[24px] font-medium tracking-[-0.02em] text-white group-hover:text-[#ff9d2e] transition-colors mt-[4px]">
                  {g.label}
                </h3>
                <p className="text-[13.5px] text-white/55 mt-[4px] leading-[1.45] max-w-[320px]">
                  {g.desc}
                </p>

                <div className="mt-16 flex flex-wrap items-center gap-[10px]">
                  {g.href && (
                    <Link
                      href={g.href}
                      className="inline-flex items-center gap-[6px] px-[14px] py-[7px] rounded-full border border-[#ff9d2e]/40 bg-[#ff9d2e]/12 text-[12.5px] font-medium text-[#ff9d2e] hover:bg-[#ff9d2e] hover:text-black transition-colors"
                    >
                      Open studio ↗
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => openModal(g.id)}
                    className="inline-flex items-center gap-[6px] px-[12px] py-[7px] rounded-full border border-white/10 bg-black/40 text-[12px] text-white/75 hover:border-white/30 hover:text-white transition-colors"
                  >
                    Quick try
                  </button>
                </div>
              </div>

              <div className="relative h-[92px] w-[92px] shrink-0 flex items-center justify-center rounded-24 border border-white/10 bg-black/50">
                <Image
                  src={g.img}
                  alt=""
                  width={64}
                  height={64}
                  className="h-[62px] w-[62px] object-contain transition-transform duration-300 group-hover:scale-110"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optional Studio Modal for Quick Try */}
      {modalGen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalGen.label}
          onClick={() => setModalId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-16"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[1200px] max-h-[90vh] flex flex-col rounded-24 border border-[#ff9d2e]/30 bg-[#0a0a0a] overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-12 px-[20px] py-[14px] border-b border-white/10 bg-[#ff9d2e]/[0.06]">
              <div className="flex items-center gap-[10px]">
                <span className="h-[8px] w-[8px] rounded-full bg-[#ff9d2e]" />
                <b className="text-[15px] font-medium">{modalGen.label}</b>
                <span className="hidden sm:inline text-[12.5px] text-white/55">· {modalGen.desc}</span>
              </div>
              <div className="flex items-center gap-12">
                {modalGen.href && (
                  <Link
                    href={modalGen.href}
                    className="text-[12.5px] text-[#ff9d2e] hover:underline"
                  >
                    Open full page ↗
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => setModalId(null)}
                  className="px-[12px] py-[5px] rounded-full border border-white/15 bg-black/60 text-[12px] text-white hover:bg-white hover:text-black transition-colors"
                >
                  Close ✕
                </button>
              </div>
            </div>
            <div className="p-[18px] overflow-y-auto flex-1">
              {renderPanel(modalGen.id)}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
