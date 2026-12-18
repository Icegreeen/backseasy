"use client";

import { useEffect, useRef } from "react";
import { hexToRgbNormalized, type ShaderParams } from "./shaders";

interface Props {
  params: ShaderParams;
  className?: string;
}

export default function Waves3DCanvas({ params, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const targetMouse = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    };

    const handleLeave = () => {
      targetMouse.x = 0.5;
      targetMouse.y = 0.5;
    };

    let width = 1;
    let height = 1;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    canvas.addEventListener("pointermove", handleMove);
    canvas.addEventListener("pointerleave", handleLeave);

    let rafId = 0;
    const start = performance.now();

    const frame = (now: number) => {
      const p = paramsRef.current;
      const t = (now - start) * 0.001 * p.speed;

      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.04;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.04;

      const mx = p.mouseInfluence ? (smoothMouse.x - 0.5) * 2 : 0;
      const my = p.mouseInfluence ? (smoothMouse.y - 0.5) * 2 : 0;

      // Clear with base color
      ctx.fillStyle = p.baseColor;
      ctx.fillRect(0, 0, width, height);

      const [ar, ag, ab] = hexToRgbNormalized(p.accentColor);
      const R = Math.round(ar * 255);
      const G = Math.round(ag * 255);
      const B = Math.round(ab * 255);

      const rows = 28;
      const cols = 52;
      const fov = 360 * p.scale;
      const horizonY = height * (0.46 + p.offsetY * 0.3) + my * 36;
      const centerX = width * (0.5 + p.offsetX * 0.35) + mx * 48;

      for (let zIdx = rows; zIdx >= 1; zIdx--) {
        const depth = zIdx / rows;
        const z = 1.2 + zIdx * 0.42;
        const perspective = fov / z;
        const alpha = Math.min(1, (1 - depth * 0.82) * 0.72 * p.intensity);

        ctx.beginPath();
        for (let xIdx = 0; xIdx <= cols; xIdx++) {
          const nx = (xIdx / cols - 0.5) * 2.6;
          const worldX = nx * 16;
          const wave =
            Math.sin(nx * 4.4 * p.scale + t * 1.15 + zIdx * 0.24) * 0.95 +
            Math.cos(nx * 2.2 - t * 0.75 + zIdx * 0.35) * 0.65;

          const screenX = centerX + worldX * (perspective * 0.085);
          const screenY = horizonY + (2.4 - wave) * (perspective * 0.14);

          if (xIdx === 0) ctx.moveTo(screenX, screenY);
          else ctx.lineTo(screenX, screenY);
        }

        ctx.strokeStyle = `rgba(${R}, ${G}, ${B}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = Math.max(0.6, (1 - depth) * 1.45);
        ctx.stroke();
      }

      // Subtle atmospheric grain dots when grain > 0
      if (p.grain > 0.02) {
        const specks = Math.floor(p.grain * 240);
        ctx.fillStyle = `rgba(255,255,255,${(p.grain * 0.08).toFixed(3)})`;
        for (let i = 0; i < specks; i++) {
          const gx = ((i * 7919 + now * 0.3) % width + width) % width;
          const gy = ((i * 104729 + now * 0.17) % height + height) % height;
          ctx.fillRect(gx, gy, 1, 1);
        }
      }

      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} />;
}
