export default function HeroExample() {
  return (
    <div className="px-24 py-24 mx-auto text-center max-w-[440px]">
      <span className="inline-block px-[10px] py-[3px] rounded-full border border-white/15 bg-black/45 text-[10.5px] uppercase tracking-[0.14em] text-white/75 mb-12">
        Hero Preview
      </span>
      <h3 className="text-[30px] leading-[1.08] font-medium tracking-[-0.03em] text-white">
        Create a cosmic <span className="text-[#ff9d2e]">Black Hole</span>.
      </h3>
      <p className="mt-12 text-[13.5px] leading-[1.55] text-white/65">
        Tune core radius, glow spread, blur, and horizon position — then drop the CSS straight into your hero section.
      </p>

      <div className="mt-24 flex items-center justify-center gap-[10px]">
        <span className="px-16 py-[8px] rounded-full bg-[#ff9d2e] text-black text-[12.5px] font-medium">
          Get started →
        </span>
        <span className="px-16 py-[8px] rounded-full border border-white/15 bg-black/45 text-[12.5px] text-white/80">
          Live demo
        </span>
      </div>
    </div>
  );
}
