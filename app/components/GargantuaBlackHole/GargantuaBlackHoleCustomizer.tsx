"use client";

import { useEffect, useRef, useState } from "react";
import { fraunces, jetbrains } from "@/components/home/fonts";

interface Preset {
  name: string;
  swatch: string;
  hue: number;
  saturate: number;
  sepia: number;
  brightness: number;
  contrast: number;
  blur: number;
  rotate: number;
  scale: number;
  speed: number;
}

const PRESETS: Preset[] = [
  { name: "Event Horizon", swatch: "#ff9d2e", hue: 138, saturate: 1.25, sepia: 0.4, brightness: 1.1, contrast: 1.25, blur: 0, rotate: 0, scale: 1, speed: 1 },
  { name: "Original Violet", swatch: "#8b5cf6", hue: 0, saturate: 1.15, sepia: 0, brightness: 1.05, contrast: 1.2, blur: 0, rotate: 0, scale: 1, speed: 1 },
  { name: "Event Crimson", swatch: "#ef4444", hue: 95, saturate: 1.55, sepia: 0.25, brightness: 1.04, contrast: 1.3, blur: 0.5, rotate: 0, scale: 1.04, speed: 1 },
  { name: "Cyber Cyan", swatch: "#06b6d4", hue: 265, saturate: 1.35, sepia: 0, brightness: 1.12, contrast: 1.22, blur: 0, rotate: 0, scale: 1, speed: 1.1 },
  { name: "Emerald Core", swatch: "#10b981", hue: 210, saturate: 1.3, sepia: 0.08, brightness: 1.08, contrast: 1.22, blur: 0.5, rotate: 0, scale: 1, speed: 0.9 },
  { name: "Supernova Pink", swatch: "#ec4899", hue: 35, saturate: 1.4, sepia: 0.05, brightness: 1.1, contrast: 1.24, blur: 0.5, rotate: 0, scale: 1, speed: 1.15 },
  { name: "Silver Eclipse", swatch: "#e5e7eb", hue: 0, saturate: 0, sepia: 0, brightness: 1.15, contrast: 1.35, blur: 0, rotate: 0, scale: 1, speed: 0.85 },
];

export default function GargantuaBlackHoleCustomizer() {
  const [hue, setHue] = useState(138);
  const [saturate, setSaturate] = useState(1.25);
  const [sepia, setSepia] = useState(0.4);
  const [brightness, setBrightness] = useState(1.1);
  const [contrast, setContrast] = useState(1.25);
  const [blur, setBlur] = useState(0);
  const [rotate, setRotate] = useState(0);
  const [scale, setScale] = useState(1);
  const [speed, setSpeed] = useState(1);
  const [showOverlayText, setShowOverlayText] = useState(true);
  const [codeTab, setCodeTab] = useState<"react" | "html">("react");
  const [copied, setCopied] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
  }, [speed]);

  const applyPreset = (p: Preset) => {
    setHue(p.hue);
    setSaturate(p.saturate);
    setSepia(p.sepia);
    setBrightness(p.brightness);
    setContrast(p.contrast);
    setBlur(p.blur);
    setRotate(p.rotate);
    setScale(p.scale);
    setSpeed(p.speed);
  };

  const filterCss = `hue-rotate(${hue}deg) saturate(${saturate}) sepia(${sepia}) brightness(${brightness}) contrast(${contrast}) blur(${blur}px)`;
  const transformCss = `rotate(${rotate}deg) scale(${scale})`;

  const reactCode = `<div className="relative min-h-screen overflow-hidden bg-black">
  <video
    aria-hidden="true"
    autoPlay
    loop
    muted
    playsInline
    src="/black-hole.webm"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover mix-blend-screen"
    style={{
      filter: "${filterCss}",
      transform: "${transformCss}",
    }}
  />
  <div className="relative z-10">{/* Your hero content */}</div>
</div>`;

  const htmlCode = `<section style="position:relative;min-height:100vh;overflow:hidden;background:#000;">
  <video
    autoplay loop muted playsinline aria-hidden="true"
    src="/black-hole.webm"
    style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;mix-blend-mode:screen;pointer-events:none;filter:${filterCss};transform:${transformCss};"
  ></video>
  <div style="position:relative;z-index:1;"><!-- Your hero content --></div>
</section>`;

  const activeCode = codeTab === "react" ? reactCode : htmlCode;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="w-full flex flex-col gap-18 text-white">
      {/* Color Presets Bar */}
      <div className="flex flex-wrap items-center justify-between gap-12">
        <div className="flex flex-wrap items-center gap-[8px]">
          <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.12em] text-white/45 mr-[4px]`}>
            Color Presets
          </span>
          {PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => applyPreset(p)}
              className="inline-flex items-center gap-[7px] px-[11px] py-[5px] rounded-full border border-white/10 bg-white/[.03] text-[12px] text-white/80 hover:border-[#ff9d2e]/60 hover:text-[#ff9d2e] transition-colors"
            >
              <span className="h-[9px] w-[9px] rounded-full" style={{ backgroundColor: p.swatch }} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-12">
          <a
            href="/black-hole.webm"
            download="backseasy-black-hole.webm"
            className="inline-flex items-center gap-[6px] px-[12px] py-[5px] rounded-full border border-[#ff9d2e]/35 bg-[#ff9d2e]/[0.08] text-[12px] text-[#ff9d2e] hover:bg-[#ff9d2e] hover:text-black font-medium transition-colors"
          >
            ↓ Download .webm
          </a>
          <button
            type="button"
            onClick={() => applyPreset(PRESETS[0])}
            className={`${jetbrains.className} text-[11px] text-white/45 hover:text-white transition-colors`}
          >
            ↻ Reset
          </button>
        </div>
      </div>

      {/* Live Video Preview Stage — Event Horizon 01 Model */}
      <div className="relative h-[400px] sm:h-[460px] rounded-out border border-[#ff9d2e]/25 bg-[#020204] overflow-hidden flex items-center justify-center">
        {/* Ambient horizon halo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[60px] h-[280px] w-[580px] rounded-full bg-[#ff9d2e]/15 blur-[100px]"
        />
        <video
          ref={videoRef}
          aria-hidden="true"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          src="/black-hole.webm"
          className="pointer-events-none absolute -top-[130px] w-[1120px] max-w-none mix-blend-screen opacity-90 transition-[filter,transform] duration-150"
          style={{
            filter: filterCss,
            transform: transformCss,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(0,0,0,0.75)_100%)]"
        />

        {/* Top HUD */}
        <div className="absolute top-12 left-12 right-12 z-10 flex items-center justify-between gap-8">
          <span className={`${jetbrains.className} inline-flex items-center gap-[7px] px-[10px] py-[4px] rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10.5px] uppercase tracking-[0.1em] text-white/80`}>
            <span className="h-[6px] w-[6px] rounded-full bg-[#ff9d2e] animate-pulse" />
            Event Horizon · Hue {hue}°
          </span>

          <button
            type="button"
            onClick={() => setShowOverlayText((v) => !v)}
            className={`${jetbrains.className} px-[10px] py-[4px] rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10.5px] text-white/75 hover:border-white/35 hover:text-white transition-colors`}
          >
            {showOverlayText ? "Hide sample hero" : "Show sample hero"}
          </button>
        </div>

        {/* Event Horizon 01 Hero Overlay Preview */}
        {showOverlayText && (
          <div className="relative z-10 flex flex-col items-center text-center px-24 pointer-events-none">
            <div className="inline-flex items-center gap-[8px] px-[12px] py-[4px] rounded-full border border-[#ff9d2e]/30 bg-black/55 backdrop-blur-md text-[11px] text-white/75 mb-16">
              <span className="h-[6px] w-[6px] rounded-full bg-[#ff9d2e]" />
              <span className={jetbrains.className}>Event Horizon · Gargantua Live</span>
            </div>
            <h3
              className={`${fraunces.className} text-[clamp(36px,5.2vw,68px)] leading-[0.94] tracking-[-0.04em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.9)]`}
            >
              Backgrounds,
              <br />
              <i className="text-[#ff9d2e]">made easy.</i>
            </h3>
            <div className="mt-24 flex items-center justify-center gap-[10px]">
              <span className="inline-flex items-center gap-[8px] h-[36px] px-18 rounded-full border border-[#ff9d2e]/60 bg-[#ff9d2e]/[0.14] backdrop-blur-xl text-white text-[12.5px] font-medium shadow-[inset_0_1px_0_rgba(255,210,150,0.28),0_0_24px_rgba(255,157,46,0.24)]">
                <span>Explore backgrounds</span>
                <span className="text-[#ff9d2e]">→</span>
              </span>
              <span className="inline-flex items-center h-[36px] px-16 rounded-full border border-white/15 bg-black/50 backdrop-blur-md text-[12.5px] text-white/80">
                Star on GitHub ★
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Controls + Code */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-16">
        {/* Controls Card */}
        <div className="rounded-out border border-white/10 bg-white/[.02] p-18 flex flex-col gap-16">
          {/* Highlighted Full-Width Hue Wheel Slider */}
          <label className="flex flex-col gap-[8px]">
            <div className="flex items-center justify-between text-[13px]">
              <span className="text-white/90 font-medium">Color Hue Shift</span>
              <span className={`${jetbrains.className} text-[12px] text-[#ff9d2e]`}>{hue}°</span>
            </div>
            <input
              type="range"
              min={0}
              max={360}
              value={hue}
              onChange={(e) => setHue(Number(e.target.value))}
              className="w-full h-[8px] rounded-full appearance-none cursor-pointer"
              style={{
                background:
                  "linear-gradient(90deg, #8b5cf6 0%, #ec4899 15%, #ef4444 30%, #ff9d2e 42%, #eab308 52%, #10b981 65%, #06b6d4 78%, #3b82f6 90%, #8b5cf6 100%)",
              }}
            />
          </label>

          {/* Fine-tuning Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-18 gap-y-16 pt-12 border-t border-white/10">
            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Saturation</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{Math.round(saturate * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={2.5}
                step={0.05}
                value={saturate}
                onChange={(e) => setSaturate(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Warmth (Sepia)</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{Math.round(sepia * 100)}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={sepia}
                onChange={(e) => setSepia(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Brightness</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{Math.round(brightness * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.5}
                max={1.8}
                step={0.02}
                value={brightness}
                onChange={(e) => setBrightness(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Contrast</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{Math.round(contrast * 100)}%</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={2}
                step={0.05}
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Tilt Rotation</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{rotate}°</span>
              </div>
              <input
                type="range"
                min={-45}
                max={45}
                value={rotate}
                onChange={(e) => setRotate(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Zoom Scale</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{scale.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.7}
                max={1.6}
                step={0.05}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Soft Blur</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{blur}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={8}
                step={0.5}
                value={blur}
                onChange={(e) => setBlur(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Playback Speed</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{speed.toFixed(2)}x</span>
              </div>
              <input
                type="range"
                min={0.3}
                max={2.2}
                step={0.1}
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Code Output Card */}
        <div className="rounded-out border border-white/10 bg-black/55 p-16 flex flex-col">
          <div className="flex flex-wrap items-center justify-between gap-12 pb-12 mb-12 border-b border-white/10">
            <div className="inline-flex items-center gap-[4px] p-[3px] rounded-full border border-white/10 bg-white/[.03]">
              {(["react", "html"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setCodeTab(tab)}
                  className={`${jetbrains.className} px-[10px] py-[4px] rounded-full text-[11px] uppercase transition-colors ${
                    codeTab === tab
                      ? "bg-white text-black font-medium"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {tab === "react" ? "React / Tailwind" : "HTML / CSS"}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className={`px-[14px] py-[6px] rounded-full text-[12px] font-medium transition-colors ${
                copied
                  ? "bg-[#22c55e] text-black"
                  : "bg-[#ff9d2e] text-black hover:bg-[#ffb057]"
              }`}
            >
              {copied ? "Copied ✓" : "Copy Code"}
            </button>
          </div>

          <pre className={`${jetbrains.className} flex-1 overflow-x-auto text-[11.5px] leading-[1.6] text-white/80`}>
            <code>{activeCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
