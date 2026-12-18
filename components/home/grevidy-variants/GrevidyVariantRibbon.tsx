"use client";

import { jetbrains } from "../fonts";

const BASE = "https://grevidy.com/";
const href = `${BASE}?utm_source=backseasy&utm_medium=home_cta&utm_campaign=partner&utm_content=cta_v3_ribbon`;

export default function GrevidyVariantRibbon() {
  return (
    <div className="relative overflow-hidden rounded-24 border border-[#22d6c6]/35 bg-[#22d6c6]/[0.06] backdrop-blur-xl px-[20px] py-[18px] sm:px-[28px] sm:py-[20px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[80px] top-1/2 -translate-y-1/2 h-[200px] w-[260px] rounded-full bg-[#22d6c6]/20 blur-[80px]"
      />

      <div className="relative flex flex-wrap items-center justify-between gap-16">
        <div className="flex items-center gap-16 min-w-0 flex-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gravity-mark.svg"
            alt=""
            aria-hidden="true"
            width={46}
            height={46}
            className="h-[46px] w-[46px] shrink-0 rounded-[12px] bg-black/65 border border-[#22d6c6]/35 p-[6px]"
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-[8px]">
              <span className="h-[7px] w-[7px] rounded-full bg-[#22d6c6]" />
              <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.1em] text-[#22d6c6]`}>
                Also built by the maker of Backseasy
              </span>
              <span className="hidden sm:inline text-white/25">·</span>
              <span className={`${jetbrains.className} hidden sm:inline text-[11px] text-white/50`}>
                Mac &amp; Windows · Free
              </span>
            </div>

            <p className="mt-[4px] text-[15px] sm:text-[16.5px] text-white leading-[1.4]">
              <strong className="font-medium">Grevidy</strong>{" "}
              <span className="text-white/70">
                — A desktop worth a screenshot, in one click. Templates &amp; live widgets for Mac and PC.
              </span>
            </p>
          </div>
        </div>

        <a
          href={href}
          target="_blank"
          rel="noopener"
          data-cta="grevidy_v3_ribbon"
          className="shrink-0 inline-flex items-center gap-[8px] h-[40px] px-[18px] rounded-full bg-[#22d6c6] text-[#03211e] text-[13.5px] font-medium hover:bg-[#3de5d6] hover:-translate-y-[1px] transition-all duration-150"
        >
          <span>See Grevidy</span>
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
