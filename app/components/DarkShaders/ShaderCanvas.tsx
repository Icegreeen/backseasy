"use client";

import { useEffect, useRef } from "react";
import { hexToRgbNormalized, VERTEX_SHADER, type ShaderParams } from "./shaders";

interface Props {
  fragmentShader: string;
  params: ShaderParams;
  className?: string;
}

export default function ShaderCanvas({ fragmentShader, params, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paramsRef = useRef(params);
  paramsRef.current = params;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl =
      (canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "high-performance" }) ||
        canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, fragmentShader);
    if (!vs || !fs) {
      if (vs) gl.deleteShader(vs);
      if (fs) gl.deleteShader(fs);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      return;
    }

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const loc = {
      uTime: gl.getUniformLocation(program, "uTime"),
      uResolution: gl.getUniformLocation(program, "uResolution"),
      uMouse: gl.getUniformLocation(program, "uMouse"),
      uBaseColor: gl.getUniformLocation(program, "uBaseColor"),
      uAccentColor: gl.getUniformLocation(program, "uAccentColor"),
      uSpeed: gl.getUniformLocation(program, "uSpeed"),
      uIntensity: gl.getUniformLocation(program, "uIntensity"),
      uScale: gl.getUniformLocation(program, "uScale"),
      uOffset: gl.getUniformLocation(program, "uOffset"),
      uMouseInfluence: gl.getUniformLocation(program, "uMouseInfluence"),
      uGrain: gl.getUniformLocation(program, "uGrain"),
    };

    const targetMouse = { x: 0.5, y: 0.5 };
    const smoothMouse = { x: 0.5, y: 0.5 };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      targetMouse.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
      targetMouse.y = Math.min(1, Math.max(0, 1 - (e.clientY - rect.top) / rect.height));
    };

    const handleLeave = () => {
      targetMouse.x = 0.5;
      targetMouse.y = 0.5;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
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
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.04;
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.04;

      const [br, bg, bb] = hexToRgbNormalized(p.baseColor);
      const [ar, ag, ab] = hexToRgbNormalized(p.accentColor);

      gl.useProgram(program);
      gl.uniform1f(loc.uTime, (now - start) * 0.001);
      gl.uniform2f(loc.uResolution, canvas.width, canvas.height);
      gl.uniform2f(loc.uMouse, smoothMouse.x, smoothMouse.y);
      gl.uniform3f(loc.uBaseColor, br, bg, bb);
      gl.uniform3f(loc.uAccentColor, ar, ag, ab);
      gl.uniform1f(loc.uSpeed, p.speed);
      gl.uniform1f(loc.uIntensity, p.intensity);
      gl.uniform1f(loc.uScale, p.scale);
      gl.uniform2f(loc.uOffset, p.offsetX, p.offsetY);
      gl.uniform1f(loc.uMouseInfluence, p.mouseInfluence ? 1.0 : 0.0);
      gl.uniform1f(loc.uGrain, p.grain);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointermove", handleMove);
      canvas.removeEventListener("pointerleave", handleLeave);
      gl.bindBuffer(gl.ARRAY_BUFFER, null);
      if (buffer) gl.deleteBuffer(buffer);
      gl.useProgram(null);
      gl.detachShader(program, vs);
      gl.detachShader(program, fs);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteProgram(program);
    };
  }, [fragmentShader]);

  return <canvas ref={canvasRef} className={`block h-full w-full ${className}`} />;
}
