"use client";

import { useMemo, useState } from "react";
import { fraunces, jetbrains } from "@/components/home/fonts";
import { DARK_SHADER_ITEMS, type DarkBgId, type ShaderParams } from "./shaders";
import ShaderCanvas from "./ShaderCanvas";
import Waves3DCanvas from "./Waves3DCanvas";
import { generateStandaloneSnippet } from "./codeExport";

const COLOR_PRESETS = [
  { name: "Silver", base: "#000000", accent: "#e2e8f0" },
  { name: "Amber", base: "#000000", accent: "#ff9d2e" },
  { name: "Teal", base: "#000000", accent: "#22d6c6" },
  { name: "Ice Blue", base: "#000000", accent: "#0db7ff" },
  { name: "Crimson", base: "#000000", accent: "#f43f5e" },
  { name: "Violet", base: "#000000", accent: "#a78bfa" },
];

export default function DarkShadersStudio({ initialId = "light-slit" }: { initialId?: DarkBgId }) {
  const initialItem =
    DARK_SHADER_ITEMS.find((item) => item.id === initialId) ?? DARK_SHADER_ITEMS[0];
  const [selectedId, setSelectedId] = useState<DarkBgId>(initialItem.id);
  const [params, setParams] = useState<ShaderParams>(initialItem.defaults);
  const [showSampleHero, setShowSampleHero] = useState(true);
  const [copied, setCopied] = useState(false);

  const activeIndex = useMemo(
    () => Math.max(0, DARK_SHADER_ITEMS.findIndex((item) => item.id === selectedId)),
    [selectedId]
  );
  const activeItem = DARK_SHADER_ITEMS[activeIndex] ?? DARK_SHADER_ITEMS[0];

  const selectBackground = (id: DarkBgId) => {
    const found = DARK_SHADER_ITEMS.find((item) => item.id === id);
    if (!found) return;
    setSelectedId(id);
    setParams(found.defaults);
  };

  const stepBackground = (delta: number) => {
    const next = DARK_SHADER_ITEMS[(activeIndex + delta + DARK_SHADER_ITEMS.length) % DARK_SHADER_ITEMS.length];
    selectBackground(next.id);
  };

  const updateParam = <K extends keyof ShaderParams>(key: K, value: ShaderParams[K]) => {
    setParams((prev) => ({ ...prev, [key]: value }));
  };

  const code = useMemo(() => generateStandaloneSnippet(activeItem, params), [activeItem, params]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="w-full flex flex-col gap-18 text-white">
      {/* 16 Background Selector Strip */}
      <div className="flex flex-col gap-[10px]">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.12em] text-white/45`}>
            {DARK_SHADER_ITEMS.length} Zero-Dependency Dark Shaders · 60fps
          </span>
          <span className={`${jetbrains.className} text-[11px] text-white/45`}>
            {String(activeIndex + 1).padStart(2, "0")} / {DARK_SHADER_ITEMS.length} · {activeItem.engine} · No Three.js
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-[8px]" role="tablist" aria-label="Dark shader backgrounds">
          {DARK_SHADER_ITEMS.map((item, idx) => {
            const on = item.id === activeItem.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={on}
                onClick={() => selectBackground(item.id)}
                className={`flex items-center justify-between gap-8 px-12 py-[8px] rounded-[12px] border text-left transition-all duration-150 ${
                  on
                    ? "border-[#ff9d2e]/60 bg-[#ff9d2e]/[0.12] text-white"
                    : "border-white/10 bg-white/[.02] text-white/65 hover:border-white/25 hover:text-white"
                }`}
              >
                <span className="text-[12.5px] font-medium truncate">
                  <span className={`${jetbrains.className} text-[10px] mr-[6px] ${on ? "text-[#ff9d2e]" : "text-white/35"}`}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {item.name}
                </span>
                <span className={`${jetbrains.className} text-[9.5px] shrink-0 ${on ? "text-[#ff9d2e]" : "text-white/35"}`}>
                  {item.engine === "WebGL" ? "GL" : "2D"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Presets + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-12">
        <div className="flex flex-wrap items-center gap-[8px]">
          <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.12em] text-white/45 mr-[4px]`}>
            Palette
          </span>
          {COLOR_PRESETS.map((p) => (
            <button
              key={p.name}
              type="button"
              onClick={() => setParams((prev) => ({ ...prev, baseColor: p.base, accentColor: p.accent }))}
              className="inline-flex items-center gap-[6px] px-[10px] py-[4px] rounded-full border border-white/10 bg-white/[.03] text-[11.5px] text-white/75 hover:border-[#ff9d2e]/60 hover:text-[#ff9d2e] transition-colors"
            >
              <span className="h-[8px] w-[8px] rounded-full" style={{ backgroundColor: p.accent }} />
              <span>{p.name}</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setParams(activeItem.defaults)}
          className={`${jetbrains.className} text-[11px] text-white/45 hover:text-white transition-colors`}
        >
          ↻ Reset uniforms
        </button>
      </div>

      {/* Live 60fps Preview Canvas */}
      <div className="relative h-[390px] sm:h-[450px] rounded-out border border-white/15 bg-black overflow-hidden">
        {activeItem.engine === "Canvas 2D" ? (
          <Waves3DCanvas params={params} />
        ) : (
          <ShaderCanvas fragmentShader={activeItem.fragment ?? ""} params={params} />
        )}

        {/* Top HUD */}
        <div className="pointer-events-none absolute top-12 left-12 right-12 z-10 flex items-center justify-between gap-8">
          <span className={`${jetbrains.className} inline-flex items-center gap-[7px] px-[10px] py-[4px] rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10.5px] uppercase tracking-[0.1em] text-white/80`}>
            <span className="h-[6px] w-[6px] rounded-full bg-[#ff9d2e]" />
            {activeItem.name} · {activeItem.engine}
          </span>

          <div className="pointer-events-auto flex items-center gap-[6px]">
            <button
              type="button"
              onClick={() => stepBackground(-1)}
              aria-label="Previous shader"
              className="h-[28px] w-[28px] rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[12px] text-white/80 hover:border-white/40 hover:text-white transition-colors flex items-center justify-center"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => stepBackground(1)}
              aria-label="Next shader"
              className="h-[28px] w-[28px] rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[12px] text-white/80 hover:border-white/40 hover:text-white transition-colors flex items-center justify-center"
            >
              →
            </button>
            <button
              type="button"
              onClick={() => setShowSampleHero((v) => !v)}
              className={`${jetbrains.className} px-[10px] py-[4px] rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10.5px] text-white/75 hover:border-white/35 hover:text-white transition-colors`}
            >
              {showSampleHero ? "Hide overlay" : "Show overlay"}
            </button>
          </div>
        </div>

        {/* Sample Hero Overlay */}
        {showSampleHero && (
          <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-24">
            <h3 className={`${fraunces.className} text-[clamp(30px,4.5vw,56px)] leading-[0.98] tracking-[-0.035em] text-white drop-shadow-[0_10px_30px_rgba(0,0,0,0.85)]`}>
              {activeItem.name}
            </h3>
            <p className="mt-12 max-w-[420px] text-[13.5px] text-white/65 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)]">
              {activeItem.desc}
            </p>
          </div>
        )}

        <span className={`${jetbrains.className} pointer-events-none absolute bottom-12 right-12 z-10 text-[10px] text-white/45`}>
          {params.mouseInfluence ? "Move cursor to interact" : "Mouse reactivity off"}
        </span>
      </div>

      {/* Uniform Controls + Standalone Code Export */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-16">
        {/* Controls Panel */}
        <div className="rounded-out border border-white/10 bg-white/[.02] p-18 flex flex-col gap-16">
          {/* Colors */}
          <div className="grid grid-cols-2 gap-12">
            <label className="flex flex-col gap-[6px] p-[10px] rounded-[12px] border border-white/10 bg-black/40 hover:border-white/25 cursor-pointer transition-colors">
              <span className={`${jetbrains.className} text-[10.5px] text-white/50`}>uAccentColor</span>
              <span className="flex items-center gap-[8px]">
                <span className="h-[18px] w-[18px] rounded-full border border-white/25" style={{ backgroundColor: params.accentColor }} />
                <span className={`${jetbrains.className} text-[12px] text-white/90 uppercase`}>{params.accentColor}</span>
              </span>
              <input type="color" value={params.accentColor} onChange={(e) => updateParam("accentColor", e.target.value)} className="sr-only" />
            </label>

            <label className="flex flex-col gap-[6px] p-[10px] rounded-[12px] border border-white/10 bg-black/40 hover:border-white/25 cursor-pointer transition-colors">
              <span className={`${jetbrains.className} text-[10.5px] text-white/50`}>uBaseColor</span>
              <span className="flex items-center gap-[8px]">
                <span className="h-[18px] w-[18px] rounded-full border border-white/25" style={{ backgroundColor: params.baseColor }} />
                <span className={`${jetbrains.className} text-[12px] text-white/90 uppercase`}>{params.baseColor}</span>
              </span>
              <input type="color" value={params.baseColor} onChange={(e) => updateParam("baseColor", e.target.value)} className="sr-only" />
            </label>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-18 gap-y-16 pt-12 border-t border-white/10">
            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Speed <span className={`${jetbrains.className} text-[10px] text-white/35`}>uSpeed</span></span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{params.speed.toFixed(2)}x</span>
              </div>
              <input type="range" min={0} max={3} step={0.05} value={params.speed} onChange={(e) => updateParam("speed", Number(e.target.value))} className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer" />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Intensity <span className={`${jetbrains.className} text-[10px] text-white/35`}>uIntensity</span></span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{params.intensity.toFixed(2)}</span>
              </div>
              <input type="range" min={0.2} max={2.2} step={0.05} value={params.intensity} onChange={(e) => updateParam("intensity", Number(e.target.value))} className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer" />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Scale <span className={`${jetbrains.className} text-[10px] text-white/35`}>uScale</span></span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{params.scale.toFixed(2)}</span>
              </div>
              <input type="range" min={0.5} max={2} step={0.05} value={params.scale} onChange={(e) => updateParam("scale", Number(e.target.value))} className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer" />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Fine Grain <span className={`${jetbrains.className} text-[10px] text-white/35`}>uGrain</span></span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{Math.round(params.grain * 100)}%</span>
              </div>
              <input type="range" min={0} max={1} step={0.05} value={params.grain} onChange={(e) => updateParam("grain", Number(e.target.value))} className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer" />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Focus X <span className={`${jetbrains.className} text-[10px] text-white/35`}>uOffset.x</span></span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{params.offsetX.toFixed(2)}</span>
              </div>
              <input type="range" min={-1} max={1} step={0.05} value={params.offsetX} onChange={(e) => updateParam("offsetX", Number(e.target.value))} className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer" />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Focus Y <span className={`${jetbrains.className} text-[10px] text-white/35`}>uOffset.y</span></span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{params.offsetY.toFixed(2)}</span>
              </div>
              <input type="range" min={-1} max={1} step={0.05} value={params.offsetY} onChange={(e) => updateParam("offsetY", Number(e.target.value))} className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer" />
            </label>
          </div>

          {/* Mouse Reactivity Toggle */}
          <div className="flex items-center justify-between pt-12 border-t border-white/10">
            <button
              type="button"
              role="switch"
              aria-checked={params.mouseInfluence}
              onClick={() => updateParam("mouseInfluence", !params.mouseInfluence)}
              className="inline-flex items-center gap-[10px] text-[12.5px] text-white/85"
            >
              <span className={`relative inline-flex h-[20px] w-[36px] items-center rounded-full transition-colors ${params.mouseInfluence ? "bg-[#ff9d2e]" : "bg-white/15"}`}>
                <span className={`inline-block h-[14px] w-[14px] rounded-full bg-black transition-transform ${params.mouseInfluence ? "translate-x-[19px]" : "translate-x-[3px]"}`} />
              </span>
              <span className="font-medium">Mouse Reactivity</span>
              <span className={`${jetbrains.className} text-[10.5px] text-white/40`}>uMouseInfluence</span>
            </button>
          </div>
        </div>

        {/* Standalone Export Code */}
        <div className="rounded-out border border-white/10 bg-black/55 p-16 flex flex-col max-h-[420px]">
          <div className="flex items-center justify-between gap-12 pb-12 mb-12 border-b border-white/10">
            <span className={`${jetbrains.className} text-[11px] uppercase tracking-[0.1em] text-white/60`}>
              React / Next.js + Tailwind · Standalone
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className={`px-[14px] py-[6px] rounded-full text-[12px] font-medium transition-colors ${
                copied ? "bg-[#22c55e] text-black" : "bg-[#ff9d2e] text-black hover:bg-[#ffb057]"
              }`}
            >
              {copied ? "Copied ✓" : "Copy Component"}
            </button>
          </div>
          <pre className={`${jetbrains.className} flex-1 overflow-auto text-[11px] leading-[1.55] text-white/80`}>
            <code>{code}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
