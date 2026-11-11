import { fraunces, jetbrains } from "./fonts";
import InViewPlay from "./InViewPlay";

export type GrevidyVariant = "b" | "b2";

const BASE = "https://grevidy.com/";
const href = (v: GrevidyVariant) =>
  `${BASE}?utm_source=backseasy&utm_medium=home_cta&utm_campaign=partner&utm_content=cta_${v}`;

/** Logo oficial do Grevidy (public/gravity-mark.svg) */
function Mark({ size = 40 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/gravity-mark.svg"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      style={{ width: size, height: size, padding: Math.round(size * 0.14) }}
      className="flex-none rounded-[12px] bg-black/60 border border-[#22d6c6]/30 box-border"
    />
  );
}

function Key({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className={`${jetbrains.className} inline-flex items-center justify-center h-[44px] min-w-[44px] px-[14px] rounded-[10px] border border-white/20 border-b-[3px] bg-white/[.06] text-[16px] text-white`}
    >
      {children}
    </kbd>
  );
}

const linkProps = (v: GrevidyVariant) => ({
  href: href(v),
  target: "_blank" as const,
  rel: "noopener",
  "data-cta": `grevidy_${v}`,
});

const BTN =
  "inline-flex items-center h-[42px] px-24 rounded-out bg-[#22d6c6] text-[#03211e] text-body font-medium hover:bg-[#22d6c6]/85 hover:-translate-y-[2px] duration-150";

/* ───────── B · Shortcut hook (principal) ───────── */
function VariantB() {
  return (
    <section
      aria-labelledby="grevidy-b-title"
      className="relative overflow-hidden w-full max-w-[1440px] mt-[110px] rounded-32 border border-[#22d6c6]/25 bg-black/40 px-[28px] py-[44px] md:px-[56px] md:py-[56px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[120px] -top-[160px] h-[420px] w-[420px] rounded-full bg-[#22d6c6]/20 blur-[110px]"
      />
      <div className="relative grid gap-[40px] lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <div className="flex items-center gap-[12px]">
            <Mark size={44} />
            <span className={`${jetbrains.className} text-[12px] text-white/55`}>
              From our partner · <span className="text-[#22d6c6]">Grevidy</span>
            </span>
          </div>
          <h2
            id="grevidy-b-title"
            className={`${fraunces.className} mt-12 text-[clamp(34px,4.6vw,64px)] leading-[1] tracking-[-0.035em]`}
          >
            Open anything
            <br />
            with <i className="text-[#22d6c6]">one shortcut.</i>
          </h2>
          <p className="mt-16 max-w-[460px] text-body text-white/65">
            Grevidy is a desktop launcher for Mac and Windows. Launch apps and check tasks, notes, calendar and routines
            without leaving what you&apos;re doing.
          </p>
          <div className="flex flex-wrap items-center gap-16 mt-32">
            <a {...linkProps("b")} className={BTN}>
              Get Grevidy, it&apos;s free
            </a>
            <span className="text-[13px] text-white/50">Mac &amp; Windows · Free plan</span>
          </div>
        </div>

        <InViewPlay className="grvb flex flex-col items-center gap-[22px]">
          <div className="grvb-keys flex items-center gap-[10px]">
            <Key>Alt</Key>
            <span className="text-white/40">+</span>
            <Key>Space</Key>
          </div>
          <div className="grvb-panel w-full max-w-[420px] rounded-[16px] border border-white/15 bg-black/70 shadow-fg overflow-hidden">
            <div className="flex items-center gap-[10px] border-b border-white/10 px-[16px] py-[12px]">
              <Mark size={22} />
              <span className={`${jetbrains.className} relative text-[13px]`}>
                <span className="grvb-ph text-white/45">Search apps, tasks, notes…</span>
                <span className="grvb-typed absolute left-0 top-0 text-white">
                  <span className="grvb-type">claude</span>
                  <span className="grvb-caret" />
                </span>
              </span>
            </div>
            <div className="grvb-results">
              {["Open Claude", "Today’s tasks", "New note"].map((t, i) => (
                <div key={t} className={`grvb-row grvb-row-${i + 1} px-[16px] py-[10px] text-[14px]`}>
                  {t}
                </div>
              ))}
            </div>
          </div>
        </InViewPlay>
      </div>
    </section>
  );
}

/* ───────── B2 · Demo animada: digitando no launcher ───────── */
function VariantB2() {
  const results = [
    ["Claude", "App"],
    ["Claude, prompt ideas", "Note"],
    ["Review designs", "Task · today 4pm"],
  ];
  return (
    <section
      aria-labelledby="grevidy-b2-title"
      className="relative overflow-hidden w-full max-w-[1440px] mt-[26px] rounded-32 border border-[#22d6c6]/25 bg-black/40 px-[28px] py-[44px] md:px-[56px] md:py-[56px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[140px] -bottom-[180px] h-[420px] w-[420px] rounded-full bg-[#22d6c6]/15 blur-[120px]"
      />
      <div className="relative grid gap-[40px] lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div aria-hidden="true" className="order-2 lg:order-1 flex flex-col items-center gap-[22px]">
          <div className="grv-keys flex items-center gap-[10px]">
            <Key>Alt</Key>
            <span className="text-white/40">+</span>
            <Key>Space</Key>
          </div>
          <div className="w-full max-w-[440px] rounded-[16px] border border-white/15 bg-black/70 shadow-fg overflow-hidden">
            <div className="flex items-center gap-[10px] border-b border-white/10 px-[16px] py-[14px]">
              <Mark size={22} />
              <span className={`${jetbrains.className} text-[14px] text-white`}>
                <span className="grv-type">claude</span>
                <span className="grv-caret" />
              </span>
            </div>
            <div className="grv-results">
              {results.map(([t, k], i) => (
                <div
                  key={t}
                  className={`flex items-center justify-between px-[16px] py-[10px] text-[14px] ${
                    i === 0 ? "bg-[#22d6c6]/10 text-white" : "text-white/60"
                  }`}
                >
                  <span>{t}</span>
                  <span className={`${jetbrains.className} text-[11px] text-white/40`}>{k}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <div className="flex items-center gap-[12px]">
            <Mark size={44} />
            <span className={`${jetbrains.className} text-[12px] text-white/55`}>
              Recommended by Backseasy · <span className="text-[#22d6c6]">Grevidy</span>
            </span>
          </div>
          <h2
            id="grevidy-b2-title"
            className={`${fraunces.className} mt-12 text-[clamp(34px,4.6vw,64px)] leading-[1] tracking-[-0.035em]`}
          >
            Your whole desktop,
            <br />
            <i className="text-[#22d6c6]">one keystroke away.</i>
          </h2>
          <p className="mt-16 max-w-[480px] text-body text-white/65">
            Type a few letters and Grevidy finds the app, task or note you need. Built for Mac and Windows, with a free
            plan.
          </p>
          <div className="flex flex-wrap items-center gap-16 mt-32">
            <a {...linkProps("b2")} className={BTN}>
              Try it free →
            </a>
            <span className="text-[13px] text-white/50">Mac &amp; Windows · Free plan</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function GrevidyCta({ variant = "b" }: { variant?: GrevidyVariant }) {
  if (variant === "b2") return <VariantB2 />;
  return <VariantB />;
}
