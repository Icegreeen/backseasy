import Link from "next/link";
import BlackHole from "@/app/components/black-hole/black-hole";
import { fraunces, jetbrains } from "./fonts";

// Opção 01 (Event Horizon — Black Hole central monumental) mantida oculta para uso futuro:
// Decisão: escolhemos a Opção 02 (Observatory) como oficial por dar destaque emoldurado e interativo ao Black Hole
// sem perder legibilidade da tipografia. Para testar ou reativar a Opção 01 no futuro, importe e renderize:
// import HeroVariantHorizon from "./hero-variants/HeroVariantHorizon";

interface Props {
  total: number;
  categories: number;
  latest?: string;
}

export default function EditorialHero({ total }: Props) {
  return (
    <section className="relative w-full max-w-[1440px] mt-[34px] pb-[28px]">
      <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-28 items-center">
        {/* Left: Editorial Copy + CTA */}
        <div>
          <div className="inline-flex flex-wrap items-center gap-[10px] px-[14px] py-[6px] rounded-full border border-[#ff9d2e]/30 bg-white/[0.04] backdrop-blur-md text-[12px] text-white/75 mb-24">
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

          <h1 className={`${fraunces.className} text-[clamp(48px,7.6vw,116px)] leading-[0.94] tracking-[-0.045em]`}>
            <span className="sr-only">Backseasy, free CSS background generator: </span>
            Backgrounds,
            <br />
            <i className="text-[#ff9d2e]">made easy.</i>
          </h1>

          <div className="flex flex-wrap items-center gap-12 mt-32">
            {/* Primary Warm Amber Glass CTA */}
            <Link
              href="/all_backgrounds"
              className="group inline-flex items-center gap-[10px] h-[46px] px-24 rounded-full border border-[#ff9d2e]/60 bg-[#ff9d2e]/[0.14] backdrop-blur-xl text-[15px] font-medium text-white shadow-[inset_0_1px_0_rgba(255,210,150,0.28),0_0_28px_rgba(255,157,46,0.22)] hover:border-[#ff9d2e] hover:bg-[#ff9d2e]/[0.24] hover:shadow-[inset_0_1px_0_rgba(255,220,170,0.38),0_0_38px_rgba(255,157,46,0.38)] hover:-translate-y-[2px] transition-all duration-200"
            >
              <span>Explore backgrounds</span>
              <span className="text-[#ff9d2e] transition-transform duration-200 group-hover:translate-x-[3px]" aria-hidden="true">
                →
              </span>
            </Link>

            {/* Secondary GitHub Star CTA */}
            <Link
              href="https://github.com/Icegreeen/backseasy"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-[9px] h-[46px] px-18 rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-[14px] text-white/80 hover:border-[#ff9d2e]/50 hover:bg-[#ff9d2e]/[0.08] hover:text-white hover:-translate-y-[2px] transition-all duration-200"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-[15px] w-[15px] text-white/75 group-hover:text-white transition-colors"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
              </svg>
              <span>Star on GitHub</span>
              <span className="text-[#ff9d2e]" aria-hidden="true">★</span>
            </Link>
          </div>
        </div>

        {/* Right: Framed Black Hole Observatory Portal */}
        <div className="relative aspect-[4/3.6] sm:aspect-[16/12] lg:aspect-[4/3.6] rounded-32 border border-[#ff9d2e]/35 bg-[#030305] overflow-hidden shadow-[0_0_70px_rgba(255,157,46,0.14)]">
          {/* Ambient glow inside portal */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(255,157,46,0.22),transparent_65%)]" />

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <BlackHole className="w-[760px] max-w-none rotate-[12deg] mix-blend-screen contrast-125 brightness-110" />
          </div>

          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/35" />

          {/* Top Observatory HUD */}
          <div className="absolute top-16 left-16 right-16 flex items-center justify-between gap-8">
            <span className={`${jetbrains.className} inline-flex items-center gap-[7px] px-[11px] py-[5px] rounded-full border border-[#ff9d2e]/35 bg-black/60 backdrop-blur-md text-[10.5px] uppercase tracking-[0.12em] text-[#ff9d2e]`}>
              <span className="h-[6px] w-[6px] rounded-full bg-[#ff9d2e] animate-pulse" />
              Gargantua · Live
            </span>
            <span className={`${jetbrains.className} text-[10.5px] text-white/50 bg-black/50 backdrop-blur-md px-[10px] py-[4px] rounded-full border border-white/10`}>
              CSS / WebM
            </span>
          </div>

          {/* Bottom Interactive Action Bar inside Portal */}
          <div className="absolute left-16 right-16 bottom-16 flex items-center justify-between gap-12 px-16 py-12 rounded-out border border-white/15 bg-black/60 backdrop-blur-xl">
            <div className="min-w-0">
              <b className="block text-[14.5px] font-medium text-white truncate">Gargantua Black Hole</b>
              <span className="block text-[11.5px] text-white/55 truncate">Recolor, tilt, speed &amp; download live</span>
            </div>
            <Link
              href="/gargantua-black-hole"
              className="shrink-0 px-[13px] py-[7px] rounded-full border border-[#ff9d2e]/50 bg-[#ff9d2e]/15 text-[#ff9d2e] text-[12px] font-medium hover:bg-[#ff9d2e] hover:text-black transition-colors"
            >
              Try it ↗
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
