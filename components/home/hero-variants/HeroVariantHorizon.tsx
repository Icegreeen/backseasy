import Link from "next/link";
import Image from "next/image";
import BlackHole from "@/app/components/black-hole/black-hole";
import { fraunces, jetbrains } from "../fonts";
import { GENERATORS_QUICK, SUPPORT } from "./shared";

export default function HeroVariantHorizon({ total }: { total: number }) {
  return (
    <div className="relative pt-[28px] pb-[12px]">
      {/* Monumental Centered Black Hole */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[160px] h-[720px] flex justify-center overflow-visible">
        <div className="relative w-full max-w-[1440px] flex justify-center">
          <div className="absolute top-[110px] h-[360px] w-[720px] rounded-full bg-[#ff9d2e]/15 blur-[110px]" />
          <BlackHole className="w-[1220px] max-w-none mix-blend-screen contrast-125 brightness-110 opacity-90" />
        </div>
      </div>

      {/* Centered Editorial Content */}
      <div className="relative flex flex-col items-center text-center pt-[24px]">
        <div className="inline-flex flex-wrap items-center justify-center gap-[10px] px-[14px] py-[6px] rounded-full border border-[#ff9d2e]/30 bg-black/55 backdrop-blur-md text-[12px] text-white/75 mb-24">
          <span className="h-[6px] w-[6px] rounded-full bg-[#ff9d2e]" />
          <span>
            Made by{" "}
            <Link className="text-[#ff9d2e] hover:underline" href="https://github.com/Icegreeen">
              Flávio Áquila
            </Link>
          </span>
          <span className="text-white/25">·</span>
          <span className={jetbrains.className}>Free · Open Source · {total} backgrounds</span>
        </div>

        <h1
          className={`${fraunces.className} text-[clamp(52px,9.6vw,134px)] leading-[0.92] tracking-[-0.045em] drop-shadow-[0_12px_40px_rgba(0,0,0,0.85)]`}
        >
          <span className="sr-only">Backseasy, free CSS background generator: </span>
          Backgrounds,
          <br />
          <i className="text-[#ff9d2e]">made easy.</i>
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-12 mt-32">
          <Link
            href="/all_backgrounds"
            className="group inline-flex items-center gap-[10px] h-[46px] px-28 rounded-full bg-[#ff9d2e] text-black text-body font-medium shadow-[0_0_32px_rgba(255,157,46,0.35)] hover:bg-[#ffb057] hover:shadow-[0_0_44px_rgba(255,157,46,0.55)] hover:-translate-y-[2px] transition-all duration-200"
          >
            <span>Explore backgrounds</span>
            <span className="transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">
              →
            </span>
          </Link>
          <a
            href="#generators"
            className="inline-flex items-center gap-[8px] h-[46px] px-24 rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-[15px] text-white/85 hover:border-[#ff9d2e]/50 hover:text-[#ff9d2e] transition-colors"
          >
            Open live studio ↓
          </a>
        </div>

        {/* Live Tools Amber Bar */}
        <div className="w-full mt-[44px] flex flex-wrap items-center justify-between gap-12 rounded-out border border-[#ff9d2e]/30 bg-[#ff9d2e]/[0.06] backdrop-blur-md px-16 py-[11px] text-left">
          <div className="flex flex-wrap items-center gap-[10px]">
            <span className="inline-flex items-center gap-[8px] mr-[4px]">
              <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#ff9d2e]" />
              <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.1em] text-[#ff9d2e]`}>
                Live Tools
              </span>
            </span>

            {GENERATORS_QUICK.map((t) => (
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
            href={SUPPORT.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-[8px] px-[13px] py-[6px] rounded-full border border-[#ff9d2e]/40 bg-[#ff9d2e]/15 text-[12px] font-medium text-[#ff9d2e] hover:bg-[#ff9d2e] hover:text-black transition-colors"
          >
            <Image src={SUPPORT.img} alt="" width={15} height={15} className="h-[15px] w-[15px] object-contain" />
            <span>{SUPPORT.title} ↗</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
