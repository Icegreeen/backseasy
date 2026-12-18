"use client";

import { useState } from "react";
import { fraunces, jetbrains } from "../fonts";

const BASE = "https://grevidy.com/";
const href = `${BASE}?utm_source=backseasy&utm_medium=home_cta&utm_campaign=partner&utm_content=cta_v1_templates`;

interface DesktopTemplate {
  id: string;
  name: string;
  sub: string;
  backdrop: string;
  clock: string;
  temp: string;
  city: string;
  motto: string;
}

const TEMPLATES: DesktopTemplate[] = [
  {
    id: "mountain",
    name: "Mountain",
    sub: "Built for work.",
    backdrop:
      "radial-gradient(100% 75% at 75% 0%, rgba(34,214,198,0.12), transparent 58%), linear-gradient(180deg, #0d171a 0%, #050809 100%)",
    clock: "2:15 PM",
    temp: "14°",
    city: "Zurich",
    motto: "DEEP WORK",
  },
  {
    id: "graphite",
    name: "Graphite",
    sub: "Written in pencil.",
    backdrop:
      "radial-gradient(100% 70% at 20% 0%, rgba(203,213,225,0.12), transparent 60%), linear-gradient(180deg, #1b1d22 0%, #0b0c0f 100%)",
    clock: "10:40 AM",
    temp: "18°",
    city: "Berlin",
    motto: "STAY SHARP",
  },
  {
    id: "skyline",
    name: "Skyline",
    sub: "The picture leads.",
    backdrop:
      "radial-gradient(100% 75% at 70% 10%, rgba(255,157,46,0.13), transparent 58%), linear-gradient(180deg, #191310 0%, #070607 100%)",
    clock: "6:30 PM",
    temp: "24°",
    city: "Tokyo",
    motto: "SHIP DAILY",
  },
];

const APP_ICONS: { label: string; d: string }[] = [
  { label: "Messages", d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" },
  { label: "Mail", d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm18 2-10 7L2 6" },
  { label: "Browser", d: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-10 10h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" },
  { label: "Code", d: "m16 18 6-6-6-6M8 6l-6 6 6 6" },
  { label: "Files", d: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" },
  { label: "Notes", d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zm0 0v6h6M8 13h8M8 17h5" },
  { label: "Music", d: "M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm12-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" },
  { label: "Favorites", d: "m12 2 3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" },
];

const MINI_DAYS = [
  "1", "2", "3", "4", "5", "6", "7",
  "8", "9", "10", "11", "12", "13", "14",
  "15", "16", "17", "18", "19", "20", "21",
];

export default function GrevidyVariantInteractive() {
  const [tplId, setTplId] = useState("mountain");
  const tpl = TEMPLATES.find((t) => t.id === tplId) ?? TEMPLATES[0];

  return (
    <div className="relative overflow-hidden rounded-32 border border-[#22d6c6]/25 bg-black/55 backdrop-blur-xl px-[24px] py-[36px] md:px-[48px] md:py-[48px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[100px] -top-[140px] h-[380px] w-[380px] rounded-full bg-[#22d6c6]/16 blur-[110px]"
      />

      <div className="relative grid gap-[36px] lg:grid-cols-[0.9fr_1.22fr] lg:items-center">
        {/* Left: Pitch */}
        <div>
          <div className="inline-flex items-center gap-[10px] px-[12px] py-[6px] rounded-full border border-[#22d6c6]/30 bg-[#22d6c6]/[0.07] mb-18">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/gravity-mark.svg"
              alt=""
              aria-hidden="true"
              width={20}
              height={20}
              className="h-[20px] w-[20px] rounded-[6px]"
            />
            <span className={`${jetbrains.className} text-[11px] text-white/75`}>
              Also built by the maker of Backseasy · <span className="text-[#22d6c6]">Grevidy</span>
            </span>
          </div>

          <h2
            id="grevidy-title"
            className={`${fraunces.className} text-[clamp(32px,4.4vw,56px)] leading-[0.98] tracking-[-0.035em] text-white`}
          >
            A desktop worth
            <br />
            <i className="text-[#22d6c6]">a screenshot.</i>
          </h2>

          <p className="mt-16 max-w-[380px] text-[15.5px] leading-[1.55] text-white/65">
            One-click desktop templates &amp; live widgets — for people who care about their setup.
          </p>

          <div className="mt-28 flex flex-wrap items-center gap-16">
            <a
              href={href}
              target="_blank"
              rel="noopener"
              data-cta="grevidy_v1_templates"
              className="group inline-flex items-center gap-[8px] h-[44px] px-24 rounded-full bg-[#22d6c6] text-[#03211e] text-[15px] font-medium shadow-[0_0_28px_rgba(34,214,198,0.28)] hover:bg-[#3de5d6] hover:-translate-y-[2px] transition-all duration-150"
            >
              <span>Get Grevidy, it&apos;s free</span>
              <span className="transition-transform duration-150 group-hover:translate-x-[3px]" aria-hidden="true">→</span>
            </a>
            <span className={`${jetbrains.className} text-[11.5px] text-white/45`}>
              Mac &amp; Windows · Free plan
            </span>
          </div>
        </div>

        {/* Right: Crisp Desktop Frame + Side Template List */}
        <div className="grid sm:grid-cols-[1fr_165px] gap-12 items-stretch">
          {/* Desktop Viewport */}
          <div
            className="relative flex flex-col justify-between rounded-[20px] border border-white/15 overflow-hidden shadow-[0_24px_70px_rgba(0,0,0,0.75)] transition-all duration-500"
            style={{ background: tpl.backdrop }}
          >
            {/* macOS Top Bar */}
            <div className="flex items-center justify-between px-[14px] py-[9px] border-b border-white/[0.07] bg-black/30">
              <div className="flex items-center gap-[5px]">
                <span className="h-[7px] w-[7px] rounded-full bg-[#22d6c6]/80" />
                <span className="h-[7px] w-[7px] rounded-full bg-white/20" />
                <span className="h-[7px] w-[7px] rounded-full bg-white/20" />
              </div>
              <span className={`${jetbrains.className} text-[9.5px] text-white/50`}>
                Thu, Dec 17 · {tpl.clock}
              </span>
            </div>

            {/* Widgets Area */}
            <div key={tpl.id} className="p-16 grid grid-cols-12 gap-[10px] animate-[fadeUp_0.25s_ease]">
              {/* Left: Search + Motto + Crisp App Icons */}
              <div className="col-span-12 sm:col-span-6 flex flex-col gap-[8px]">
                <div className="flex items-center gap-[8px] px-[10px] py-[7px] rounded-[9px] border border-white/10 bg-black/55 backdrop-blur-md">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[12px] w-[12px] text-white/45 shrink-0">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                  <span className="text-[11px] text-white/45">Search</span>
                </div>

                <div className="py-[5px] rounded-[9px] border border-white/[0.08] bg-black/50 text-center">
                  <span className={`${jetbrains.className} text-[8.5px] tracking-[0.22em] text-white/70`}>
                    {tpl.motto}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-[6px] pt-[2px]">
                  {APP_ICONS.map(({ label, d }) => (
                    <div
                      key={label}
                      className="flex flex-col items-center justify-center py-[7px] rounded-[9px] border border-white/[0.08] bg-black/45"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-[13px] w-[13px] text-white/75 mb-[4px]"
                      >
                        <path d={d} />
                      </svg>
                      <span className="text-[8.5px] text-white/45 truncate max-w-full px-[2px]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: Weather + Clock + Real Mini Calendar */}
              <div className="col-span-12 sm:col-span-6 flex flex-col gap-[8px]">
                <div className="flex items-center justify-between px-12 py-[10px] rounded-[11px] border border-white/10 bg-black/50 backdrop-blur-md">
                  <div className="flex items-center gap-[6px]">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-[14px] w-[14px] text-white/70">
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                    </svg>
                    <div>
                      <span className="block text-[15px] font-medium text-white leading-none">{tpl.temp}</span>
                      <span className="block text-[9px] text-white/45 mt-[2px]">{tpl.city}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-[15px] font-medium text-white leading-none">{tpl.clock}</span>
                    <span className="block text-[9px] text-white/45 mt-[2px]">Thu, Dec 17</span>
                  </div>
                </div>

                {/* Mini Calendar Widget */}
                <div className="flex-1 p-[10px] rounded-[11px] border border-white/10 bg-black/55 backdrop-blur-md">
                  <div className="flex items-center justify-between mb-[6px]">
                    <span className={`${jetbrains.className} text-[9px] uppercase tracking-[0.12em] text-white/60`}>
                      DEC 17
                    </span>
                    <span className="text-[9px] text-white/40">21:00 Movie night</span>
                  </div>
                  <div className={`${jetbrains.className} grid grid-cols-7 gap-y-[3px] text-center text-[9px]`}>
                    {MINI_DAYS.map((d) => {
                      const today = d === "17";
                      return (
                        <span
                          key={d}
                          className={`mx-auto flex h-[16px] w-[16px] items-center justify-center rounded-full ${
                            today
                              ? "bg-[#22d6c6] text-[#03211e] font-semibold"
                              : "text-white/50"
                          }`}
                        >
                          {d}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle Footer Line */}
            <div className="flex items-center justify-between px-[14px] py-[7px] border-t border-white/[0.06] bg-black/35 text-[9.5px] text-white/40">
              <span className={jetbrains.className}>Drag the icons ↔</span>
              <span className={jetbrains.className}>{tpl.name} · your desktop</span>
            </div>
          </div>

          {/* Sleek Vertical Template Selector */}
          <div className="grid grid-cols-3 sm:grid-cols-1 gap-[8px]" role="tablist" aria-label="Desktop templates">
            {TEMPLATES.map((t) => {
              const on = t.id === tpl.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTplId(t.id)}
                  className={`flex flex-col justify-center text-left px-12 py-[10px] rounded-[12px] border transition-all duration-200 ${
                    on
                      ? "border-white/25 bg-white/[0.07] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "border-white/[0.06] bg-white/[0.015] text-white/55 hover:border-white/15 hover:text-white/85"
                  }`}
                >
                  <span className="text-[12.5px] font-medium leading-tight">{t.name}</span>
                  <span className="text-[10.5px] text-white/40 mt-[2px] leading-tight">{t.sub}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
