'use client';

import { useState } from 'react';
import { jetbrains } from '@/components/home/fonts';

interface Preset {
  name: string;
  size: number;
  speed: number;
  blur: number;
  opacity: number;
  color1: string;
  color2: string;
}

const PRESETS: Preset[] = [
  { name: 'Cosmic Violet', size: 420, speed: 10, blur: 75, opacity: 0.95, color1: '#6e20ff', color2: '#ef7be9' },
  { name: 'Solar Flare', size: 460, speed: 12, blur: 85, opacity: 0.9, color1: '#ff9d2e', color2: '#ff3b30' },
  { name: 'Cyber Cyan', size: 440, speed: 9, blur: 70, opacity: 0.9, color1: '#06b6d4', color2: '#3b82f6' },
  { name: 'Emerald Drift', size: 480, speed: 16, blur: 90, opacity: 0.85, color1: '#10b981', color2: '#14b8a6' },
];

export default function NebulaEffect() {
  const [size, setSize] = useState(420);
  const [speed, setSpeed] = useState(10);
  const [blur, setBlur] = useState(75);
  const [opacity, setOpacity] = useState(0.95);
  const [color1, setColor1] = useState('#6e20ff');
  const [color2, setColor2] = useState('#ef7be9');
  const [copied, setCopied] = useState(false);

  const applyPreset = (p: Preset) => {
    setSize(p.size);
    setSpeed(p.speed);
    setBlur(p.blur);
    setOpacity(p.opacity);
    setColor1(p.color1);
    setColor2(p.color2);
  };

  const generatedCode = `<div
  style={{
    width: "${size}px",
    height: "400px",
    filter: "blur(${blur}px)",
    backgroundImage: "linear-gradient(${color1}, ${color2})",
    animation: "nebulaSpin ${speed}s linear infinite",
    opacity: ${opacity},
    borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
  }}
/>`;

  const fullCode = `<style>
  @keyframes nebulaSpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
</style>

${generatedCode}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(fullCode);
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
              <span
                className="h-[8px] w-[8px] rounded-full"
                style={{ background: `linear-gradient(135deg, ${p.color1}, ${p.color2})` }}
              />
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

      {/* Studio Split */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-16 items-stretch">
        {/* Live Preview Stage */}
        <div className="relative min-h-[420px] xl:min-h-[540px] flex items-center justify-center rounded-out border border-white/10 bg-[#050507] overflow-hidden">
          <span className={`${jetbrains.className} absolute top-12 left-12 z-10 px-[10px] py-[4px] rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10.5px] uppercase tracking-[0.1em] text-white/80`}>
            Live preview · {speed}s loop
          </span>
          <div
            className="rounded-[30%_70%_70%_30%/30%_30%_70%_70%]"
            style={{
              width: `${Math.min(size, 800)}px`,
              height: '380px',
              filter: `blur(${blur}px)`,
              backgroundImage: `linear-gradient(${color1}, ${color2})`,
              animation: `nebulaSpin ${Math.max(5, speed)}s linear infinite`,
              opacity,
              maxWidth: '90%',
              maxHeight: '90%',
            }}
          />
        </div>

        {/* Right Controls + Code */}
        <div className="flex flex-col gap-16">
          <div className="rounded-out border border-white/10 bg-white/[.02] p-18 flex flex-col gap-16">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-18 gap-y-16">
              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Size</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{size}px</span>
                </div>
                <input
                  type="range"
                  min={260}
                  max={760}
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Rotation Speed</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{speed}s</span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={45}
                  value={speed}
                  onChange={(e) => setSpeed(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Blur</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{blur}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={180}
                  value={blur}
                  onChange={(e) => setBlur(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <div className="flex items-center justify-between text-[12.5px]">
                  <span className="text-white/80 font-medium">Opacity</span>
                  <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{Math.round(opacity * 100)}%</span>
                </div>
                <input
                  type="range"
                  min={0.1}
                  max={1}
                  step={0.05}
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
              </label>
            </div>

            {/* 2 Color Pickers */}
            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-white/10">
              {[
                { label: 'Primary Color', value: color1, set: setColor1 },
                { label: 'Secondary Color', value: color2, set: setColor2 },
              ].map((c) => (
                <label
                  key={c.label}
                  className="flex flex-col gap-[6px] p-[10px] rounded-[12px] border border-white/10 bg-black/40 hover:border-white/25 cursor-pointer transition-colors"
                >
                  <span className="text-[11px] text-white/55">{c.label}</span>
                  <span className="flex items-center gap-[8px]">
                    <span
                      className="h-[18px] w-[18px] shrink-0 rounded-full border border-white/25"
                      style={{ backgroundColor: c.value }}
                    />
                    <span className={`${jetbrains.className} text-[12px] text-white/85 uppercase`}>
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
          </div>

          {/* Code Output */}
          <div className="rounded-out border border-white/10 bg-black/55 p-16 flex flex-col">
            <div className="flex items-center justify-between gap-12 pb-12 mb-12 border-b border-white/10">
              <span className={`${jetbrains.className} text-[11.5px] uppercase tracking-[0.1em] text-white/60`}>
                Generated Code
              </span>
              <button
                type="button"
                onClick={copyToClipboard}
                className={`px-[14px] py-[6px] rounded-full text-[12px] font-medium transition-colors ${
                  copied
                    ? 'bg-[#22c55e] text-black'
                    : 'bg-[#ff9d2e] text-black hover:bg-[#ffb057]'
                }`}
              >
                {copied ? 'Copied ✓' : 'Copy Code'}
              </button>
            </div>
            <pre className={`${jetbrains.className} overflow-x-auto text-[11.5px] leading-[1.6] text-white/80`}>
              <code>{generatedCode}</code>
            </pre>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes nebulaSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
