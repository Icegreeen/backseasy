'use client';

import React, { useState } from 'react';
import { jetbrains } from '@/components/home/fonts';

interface Preset {
  name: string;
  blur: number;
  opacity: number;
  shadow: number;
  saturation: number;
  gradient: 'light' | 'dark' | 'none';
  color: string;
  grainy: boolean;
  grainyOpacity: number;
}

const PRESETS: Preset[] = [
  { name: 'Obsidian', blur: 10, opacity: 0.14, shadow: 0.45, saturation: 120, gradient: 'dark', color: '#ffffff', grainy: false, grainyOpacity: 0.2 },
  { name: 'Amber Glass', blur: 14, opacity: 0.16, shadow: 0.35, saturation: 140, gradient: 'light', color: '#ff9d2e', grainy: false, grainyOpacity: 0.2 },
  { name: 'Arctic Mist', blur: 18, opacity: 0.22, shadow: 0.2, saturation: 155, gradient: 'light', color: '#e0f2fe', grainy: false, grainyOpacity: 0.15 },
  { name: 'Noisy Film', blur: 12, opacity: 0.12, shadow: 0.5, saturation: 110, gradient: 'dark', color: '#ffffff', grainy: true, grainyOpacity: 0.3 },
];

const FrostedGlassGenerator: React.FC = () => {
  const [blur, setBlur] = useState(10);
  const [opacity, setOpacity] = useState(0.14);
  const [shadowIntensity, setShadowIntensity] = useState(0.45);
  const [gradient, setGradient] = useState<'light' | 'dark' | 'none'>('dark');
  const [color, setColor] = useState('#ffffff');
  const [saturation, setSaturation] = useState(120);
  const [grainyActive, setGrainyActive] = useState(false);
  const [grainyOpacity, setGrainyOpacity] = useState(0.2);
  const [copied, setCopied] = useState(false);

  const applyPreset = (p: Preset) => {
    setBlur(p.blur);
    setOpacity(p.opacity);
    setShadowIntensity(p.shadow);
    setSaturation(p.saturation);
    setGradient(p.gradient);
    setColor(p.color);
    setGrainyActive(p.grainy);
    setGrainyOpacity(p.grainyOpacity);
  };

  const alphaHex = Math.round(opacity * 255)
    .toString(16)
    .padStart(2, '0')
    .toUpperCase();

  const grainyBackground = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23a)' opacity='${grainyOpacity}'/%3E%3C/svg%3E")`;

  const gradientBackground =
    gradient === 'light'
      ? 'linear-gradient(to top right, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0))'
      : gradient === 'dark'
        ? 'linear-gradient(to top right, rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0))'
        : 'none';

  const combinedBackground = grainyActive
    ? gradient === 'none'
      ? grainyBackground
      : `${gradientBackground}, ${grainyBackground}`
    : gradientBackground;

  const generatedCSS = `.frosted-glass {
  backdrop-filter: blur(${blur}px) saturate(${saturation}%);
  -webkit-backdrop-filter: blur(${blur}px) saturate(${saturation}%);
  background-color: ${color}${alphaHex};
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  box-shadow: inset 0 0 30px rgba(0, 0, 0, ${shadowIntensity});
  background-image: ${combinedBackground};
  background-size: ${grainyActive ? 'cover, 182px' : 'cover'};
  background-repeat: ${grainyActive ? 'no-repeat, repeat' : 'no-repeat'};
}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedCSS);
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
              className="px-[11px] py-[5px] rounded-full border border-white/10 bg-white/[.03] text-[12px] text-white/75 hover:border-[#ff9d2e]/60 hover:text-[#ff9d2e] transition-colors"
            >
              {p.name}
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

      {/* Live Preview Stage */}
      <div
        className="relative h-[340px] sm:h-[380px] overflow-hidden rounded-out border border-white/10 flex items-center justify-center p-16"
        style={{
          backgroundImage:
            'url(https://github.com/user-attachments/assets/bb052fda-d221-411e-b244-2d352c4cba2e)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <span className={`${jetbrains.className} absolute top-12 left-12 px-[10px] py-[4px] rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10.5px] uppercase tracking-[0.1em] text-white/80`}>
          Live preview
        </span>

        <div
          className="relative w-full max-w-[460px] h-[210px] flex flex-col items-center justify-center gap-6 p-24 text-center"
          style={{
            backdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
            WebkitBackdropFilter: `blur(${blur}px) saturate(${saturation}%)`,
            backgroundColor: `${color}${alphaHex}`,
            borderRadius: '18px',
            border: '1px solid rgba(255, 255, 255, 0.24)',
            boxShadow: `inset 0 0 30px rgba(0, 0, 0, ${shadowIntensity}), 0 20px 50px rgba(0, 0, 0, 0.35)`,
            backgroundImage: combinedBackground,
            backgroundSize: grainyActive ? 'cover, 182px' : 'cover',
            backgroundRepeat: grainyActive ? 'no-repeat, repeat' : 'no-repeat',
            transition: 'all 0.25s ease',
          }}
        >
          <span className={`${jetbrains.className} text-[10.5px] uppercase tracking-[0.14em] text-white/75`}>
            Glassmorphism Card
          </span>
          <p className="text-[24px] font-medium tracking-[-0.02em] text-white">Frosted Glass</p>
          <p className={`${jetbrains.className} text-[11.5px] text-white/80`}>
            blur {blur}px · saturate {saturation}% · opacity {Math.round(opacity * 100)}%
          </p>
        </div>
      </div>

      {/* Controls + Generated CSS */}
      <div className="grid grid-cols-1 xl:grid-cols-[1.15fr_1fr] gap-16">
        {/* Controls Card */}
        <div className="rounded-out border border-white/10 bg-white/[.02] p-18 flex flex-col gap-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-18 gap-y-16">
            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Blur</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{blur}px</span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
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
                min={0}
                max={1}
                step={0.02}
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Inner Shadow</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{shadowIntensity.toFixed(1)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={shadowIntensity}
                onChange={(e) => setShadowIntensity(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>

            <label className="flex flex-col gap-[8px]">
              <div className="flex items-center justify-between text-[12.5px]">
                <span className="text-white/80 font-medium">Saturation</span>
                <span className={`${jetbrains.className} text-[11.5px] text-[#ff9d2e]`}>{saturation}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={200}
                value={saturation}
                onChange={(e) => setSaturation(Number(e.target.value))}
                className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
              />
            </label>
          </div>

          {/* Tint + Gradient + Grain */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 pt-12 border-t border-white/10">
            <div className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] text-white/80 font-medium">Gradient Overlay</span>
              <div className="grid grid-cols-3 gap-[6px] p-[4px] rounded-[12px] border border-white/10 bg-black/40">
                {(['light', 'dark', 'none'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setGradient(mode)}
                    className={`py-[6px] rounded-[8px] text-[12px] capitalize transition-colors ${
                      gradient === mode
                        ? 'bg-[#ff9d2e] text-black font-medium'
                        : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-[8px]">
              <span className="text-[12.5px] text-white/80 font-medium">Glass Tint</span>
              <label className="relative flex items-center justify-between gap-12 px-12 h-[38px] rounded-[12px] border border-white/10 bg-black/40 hover:border-white/25 cursor-pointer transition-colors">
                <span className="flex items-center gap-[10px]">
                  <span
                    className="h-[18px] w-[18px] rounded-full border border-white/30"
                    style={{ backgroundColor: color }}
                  />
                  <span className={`${jetbrains.className} text-[12px] text-white/85 uppercase`}>{color}</span>
                </span>
                <span className="text-[11px] text-white/45">Pick</span>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="sr-only"
                />
              </label>
            </div>
          </div>

          {/* Grain toggle + slider */}
          <div className="flex flex-wrap items-center justify-between gap-12 pt-12 border-t border-white/10">
            <button
              type="button"
              role="switch"
              aria-checked={grainyActive}
              onClick={() => setGrainyActive((v) => !v)}
              className="inline-flex items-center gap-[10px] text-[12.5px] text-white/85"
            >
              <span
                className={`relative inline-flex h-[20px] w-[36px] items-center rounded-full transition-colors ${
                  grainyActive ? 'bg-[#ff9d2e]' : 'bg-white/15'
                }`}
              >
                <span
                  className={`inline-block h-[14px] w-[14px] rounded-full bg-black transition-transform ${
                    grainyActive ? 'translate-x-[19px]' : 'translate-x-[3px]'
                  }`}
                />
              </span>
              <span className="font-medium">Granulated Noise</span>
            </button>

            {grainyActive && (
              <label className="flex items-center gap-12 flex-1 min-w-[180px] max-w-[260px]">
                <span className={`${jetbrains.className} text-[11px] text-white/55`}>Grain</span>
                <input
                  type="range"
                  min={0.05}
                  max={0.8}
                  step={0.05}
                  value={grainyOpacity}
                  onChange={(e) => setGrainyOpacity(Number(e.target.value))}
                  className="w-full h-[4px] rounded-full bg-white/15 accent-[#ff9d2e] cursor-pointer"
                />
                <span className={`${jetbrains.className} text-[11px] text-[#ff9d2e]`}>{grainyOpacity.toFixed(2)}</span>
              </label>
            )}
          </div>
        </div>

        {/* Code Output Card */}
        <div className="rounded-out border border-white/10 bg-black/55 p-16 flex flex-col">
          <div className="flex items-center justify-between gap-12 pb-12 mb-12 border-b border-white/10">
            <span className={`${jetbrains.className} text-[11.5px] uppercase tracking-[0.1em] text-white/60`}>
              Generated CSS
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className={`px-[14px] py-[6px] rounded-full text-[12px] font-medium transition-colors ${
                copied
                  ? 'bg-[#22c55e] text-black'
                  : 'bg-[#ff9d2e] text-black hover:bg-[#ffb057]'
              }`}
            >
              {copied ? 'Copied ✓' : 'Copy CSS'}
            </button>
          </div>
          <pre className={`${jetbrains.className} flex-1 overflow-x-auto text-[12px] leading-[1.6] text-white/80`}>
            <code>{generatedCSS}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};

export default FrostedGlassGenerator;
