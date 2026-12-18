import { hexToRgbNormalized, VERTEX_SHADER, type DarkShaderItem, type ShaderParams } from "./shaders";

function toComponentName(name: string) {
  return (
    name
      .replace(/[^a-zA-Z0-9]+/g, " ")
      .trim()
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join("") + "Background"
  );
}

export function generateStandaloneSnippet(item: DarkShaderItem, params: ShaderParams): string {
  const compName = toComponentName(item.name);

  if (item.engine === "Canvas 2D") {
    const [ar, ag, ab] = hexToRgbNormalized(params.accentColor);
    const R = Math.round(ar * 255);
    const G = Math.round(ag * 255);
    const B = Math.round(ab * 255);

    return `"use client";

import { useEffect, useRef } from "react";

// Zero-dependency 60fps 3D Waves background (Canvas 2D) — exported from Backseasy
export default function ${compName}() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      target.x = (e.clientX - r.left) / (r.width || 1);
      target.y = (e.clientY - r.top) / (r.height || 1);
    };

    let width = 1, height = 1;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth || 1;
      height = canvas.clientHeight || 1;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    ${params.mouseInfluence ? 'window.addEventListener("pointermove", onMove);' : ""}

    let raf = 0;
    const start = performance.now();
    const render = (now: number) => {
      const t = (now - start) * 0.001 * ${params.speed.toFixed(2)};
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      const mx = ${params.mouseInfluence ? "(mouse.x - 0.5) * 2" : "0"};
      const my = ${params.mouseInfluence ? "(mouse.y - 0.5) * 2" : "0"};

      ctx.fillStyle = "${params.baseColor}";
      ctx.fillRect(0, 0, width, height);

      const rows = 28, cols = 52;
      const fov = ${(360 * params.scale).toFixed(1)};
      const horizonY = height * ${(0.46 + params.offsetY * 0.3).toFixed(3)} + my * 36;
      const centerX = width * ${(0.5 + params.offsetX * 0.35).toFixed(3)} + mx * 48;

      for (let zIdx = rows; zIdx >= 1; zIdx--) {
        const depth = zIdx / rows;
        const p = fov / (1.2 + zIdx * 0.42);
        const alpha = Math.min(1, (1 - depth * 0.82) * ${(0.72 * params.intensity).toFixed(3)});
        ctx.beginPath();
        for (let xIdx = 0; xIdx <= cols; xIdx++) {
          const nx = (xIdx / cols - 0.5) * 2.6;
          const wave =
            Math.sin(nx * ${(4.4 * params.scale).toFixed(2)} + t * 1.15 + zIdx * 0.24) * 0.95 +
            Math.cos(nx * 2.2 - t * 0.75 + zIdx * 0.35) * 0.65;
          const sx = centerX + nx * 16 * (p * 0.085);
          const sy = horizonY + (2.4 - wave) * (p * 0.14);
          xIdx === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
        }
        ctx.strokeStyle = \`rgba(${R}, ${G}, ${B}, \${alpha.toFixed(3)})\`;
        ctx.lineWidth = Math.max(0.6, (1 - depth) * 1.45);
        ctx.stroke();
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ${params.mouseInfluence ? 'window.removeEventListener("pointermove", onMove);' : ""}
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 h-full w-full pointer-events-none" />;
}`;
  }

  const [br, bg, bb] = hexToRgbNormalized(params.baseColor);
  const [ar, ag, ab] = hexToRgbNormalized(params.accentColor);
  const frag = (item.fragment ?? "").trim();

  return `"use client";

import { useEffect, useRef } from "react";

const VERT = \`${VERTEX_SHADER.trim()}\`;

const FRAG = \`${frag}\`;

// Zero-dependency 60fps WebGL background (${item.name}) — exported from Backseasy
export default function ${compName}() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, VERT);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const target = { x: 0.5, y: 0.5 };
    const mouse = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / (window.innerWidth || 1);
      target.y = 1 - e.clientY / (window.innerHeight || 1);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    ${params.mouseInfluence ? 'window.addEventListener("pointermove", onMove);' : ""}

    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      mouse.x += (target.x - mouse.x) * 0.04;
      mouse.y += (target.y - mouse.y) * 0.04;
      gl.useProgram(prog);
      gl.uniform1f(u("uTime"), (now - start) * 0.001);
      gl.uniform2f(u("uResolution"), canvas.width, canvas.height);
      gl.uniform2f(u("uMouse"), mouse.x, mouse.y);
      gl.uniform3f(u("uBaseColor"), ${br.toFixed(4)}, ${bg.toFixed(4)}, ${bb.toFixed(4)});
      gl.uniform3f(u("uAccentColor"), ${ar.toFixed(4)}, ${ag.toFixed(4)}, ${ab.toFixed(4)});
      gl.uniform1f(u("uSpeed"), ${params.speed.toFixed(2)});
      gl.uniform1f(u("uIntensity"), ${params.intensity.toFixed(2)});
      gl.uniform1f(u("uScale"), ${params.scale.toFixed(2)});
      gl.uniform2f(u("uOffset"), ${params.offsetX.toFixed(2)}, ${params.offsetY.toFixed(2)});
      gl.uniform1f(u("uMouseInfluence"), ${params.mouseInfluence ? "1.0" : "0.0"});
      gl.uniform1f(u("uGrain"), ${params.grain.toFixed(2)});
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      ${params.mouseInfluence ? 'window.removeEventListener("pointermove", onMove);' : ""}
      gl.deleteBuffer(buf);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(prog);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10 h-full w-full pointer-events-none" />;
}`;
}
