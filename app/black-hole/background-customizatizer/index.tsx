'use client';

import { useState } from "react";
import { jetbrains } from "@/components/home/fonts";
import HeroExample from "./HeroExample";

interface Preset {
  name: string;
  coreSize: number;
  size: number;
  outerSize: number;
  color1: string;
  color2: string;
  color3: string;
  blur: number;
  position: "top" | "center" | "bottom";
}

const PRESETS: Preset[] = [
  { name: "Solar Eclipse", coreSize: 38, size: 52, outerSize: 82, color1: "#000000", color2: "#ff9d2e", color3: "#050505", blur: 10, position: "bottom" },
  { name: "Obsidian Void", coreSize: 40, size: 50, outerSize: 80, color1: "#000000", color2: "#3b3a3a", color3: "#000000", blur: 10, position: "bottom" },
  { name: "Violet Horizon", coreSize: 36, size: 54, outerSize: 88, color1: "#05020a", color2: "#7c3aed", color3: "#000000", blur: 12, position: "top" },
  { name: "Deep Singularity", coreSize: 32, size: 48, outerSize: 78, color1: "#000000", color2: "#0ea5e9", color3: "#000000", blur: 14, position: "center" },
];

export default function BlackHoleCustomizer() {
  const [size, setSize] = useState(52);
  const [coreSize, setCoreSize] = useState(38);
  const [outerSize, setOuterSize] = useState(82);
  const [color1, setColor1] = useState("#000000");
  const [color2, setColor2] = useState("#ff9d2e");
  const [color3, setColor3] = useState("#050505");
  const [blur, setBlur] = useState(10);
  const [position, setPosition] = useState<"top" | "center" | "bottom">("bottom");
  const [copied, setCopied] = useState(false);

  const applyPreset = (p: Preset) => {
    setCoreSize(p.coreSize);
    setSize(p.size);
    setOuterSize(p.outerSize);
    setColor1(p.color1);
    setColor2(p.color2);
    setColor3(p.color3);
    setBlur(p.blur);
    setPosition(p.position);
  };

  const backgroundImage = `radial-gradient(circle at ${position}, ${color1} ${coreSize}%, ${color2} ${size}%, ${color3} ${outerSize}%)`;
  const filterValue = `blur(${blur}px)`;

  const generatedCode = `<section
  className="flex flex-col items-center h-screen"
  style={{
    backgroundImage: "${backgroundImage}",
    filter: "${filterValue}",
  }}
>
  {/* your component or page */}
</section>`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generatedCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="w-full flex flex-col gap-18 text-white">
      {/* Presets bar */}
      <div className="flex flex-wrap items-center justify-between gap-12">
        <div className="flex flex-wrap items-center gap-[8px]">
          <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.12em] text-white/45 mr-[4px]`}>
            Presets
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => applyPreset(p)}
              className="inline-flex items-center gap-[6px] px-[11px] py-[5px] rounded-full border border-white/10 bg-white/[.03] text-[12px] text-white/75 hover:border-[#ff9d2e]/60 hover:text-[#ff9d2e] transition-colors"
            >
              <span className="h-[8px] w-[8px] rounded-full" style={{ backgroundColor: p.color2 }} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => applyPreset(PRESETS[0])}
          className={`${jetbrains.className} text-[11px] text-white/45 hover:text-white transition-colors`}
        >
          ↻ Reset
        </button>
      </div>

      {/* Main Studio Split */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-16 items-stretch">
        {/* Live Preview Stage */}
        <div className="relative min-h-[420px] xl:min-h-[540px] flex items-center justify-center rounded-out border border-white/10 bg-black overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage,
              filter: filterValue,
            }}
          />
          <span className={`${jetbrains.className} absolute top-12 left-12 z-10 px-[10px] py-[4px] rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10.5px] uppercase tracking-[0.1em] text-white/80`}>
            Live preview · {position}
          </span>
          <div className="relative z-10 hidden sm:block scale-90">
            <HeroExample />
          </div>
        </div>

        {/* Right Controls + Code */}
        <div className="flex flex-col gap-16">
          <div className="rounded-out border border-white/10 bg-white/[.02] p-18 flex flex-col gap-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-18 gap-y-16">
              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Core Radius</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{coreSize}%</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={50}
                  value={coreSize}
                  onChange={(e) => setCoreSize(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Ring Spread</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{size}%</span>
                </div>
                <input
                  type="range"
                  min={30}
                  max={100}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Outer Fade</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{outerSize}%</span>
                </div>
                <input
                  type="range"
                  min={50}
                  max={150}
                  value={outerSize}
                  onChange={(e) => setOuterSize(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Blur Intensity</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{blur}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={20}
                  value={blur}
                  onChange={(e) => setBlur(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>
            </div>

            {/* 3 Color Pickers */}
            <div className="grid grid-cols-3 gap-[10px] pt-12 border-t border-white/10">
              {[
                { label: "Core", value: color1, set: setColor1 },
                { label: "Glow Ring", value: color2, set: setColor2 },
                { label: "Outer", value: color3, set: setColor3 },
              ].map((c) => (
                <label
                  key={c.label}
                  className="flex flex-col gap-[6px] p-[10px] rounded-[12px] border border-white/10 bg-black/40 hover:border-white/25 cursor-pointer transition-colors"
                >
                  <span className="text-[11px] text-white/55">{c.label}</span>
                  <span className="flex items-center gap-[8px]">
                    <span
                      className="h-[16px] w-[16px] shrink-0 rounded-full border border-white/25"
                      style={{ backgroundColor: c.value }}
                    />
                    <span className={`${jetbrains.className} text-[11px] text-white/85 uppercase truncate`}>
                      {c.value}
                    </span>
                  </span>
                  <input
                    type="color"
                    value={c.value}
                    onChange={(e) => c.set(e.target.value)}
                    className="sr-only"
                  />
                </label>
              ))}
            </div>

            {/* Position Segmented Control */}
            <div className="flex flex-col gap-[8px] pt-12 border-t border-white/10">
              <span className="text-[12.5px] text-white/80 font-medium">Horizon Position</span>
              <div className="grid grid-cols-3 gap-[6px] p-[4px] rounded-[12px] border border-white/10 bg-black/40">
                {(["top", "center", "bottom"] as const).map((pos) => (
                  <button
                    key={pos}
                    type="button"
                    onClick={() => setPosition(pos)}
                    className={`py-[6px] rounded-[8px] text-[12px] capitalize transition-colors ${
                      position === pos
                        ? "bg-[#ff9d2e] text-black font-medium"
                        : "text-white/65 hover:text-white"
                    }`}
                  >
                    {pos}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Code Output */}
          <div className="rounded-out border border-white/10 bg-black/55 p-16 flex flex-col">
            <div className="flex items-center justify-between gap-12 pb-12 mb-12 border-b border-white/10">
              <span className={`${jetbrains.className} text-[11.5px] uppercase tracking-[0.1em] text-white/60`}>
                Generated JSX
              </span>
              <button
                type="button"
                onClick={copyToClipboard}
                className={`px-[14px] py-[6px] rounded-full text-[12px] font-medium transition-colors ${
                  copied
                    ? "bg-[#22c55e] text-black"
                    : "bg-[#ff9d2e] text-black hover:bg-[#ffb057]"
                }`}
              >
                {copied ? "Copied ✓" : "Copy Code"}
              </button>
            </div>
            <pre className={`${jetbrains.className} overflow-x-auto text-[11.5px] leading-[1.6] text-white/80`}>
              <code>{generatedCode}</code>
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
