"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { GENERATORS } from "./data";
import GeneratorVariantWorkbench, { type GeneratorMeta } from "./generators-variants/GeneratorVariantWorkbench";
// Oculto por enquanto (opção 03 · Ambient Showcase): reative importando e renderizando <GeneratorVariantShowcase ... />
// import GeneratorVariantShowcase from "./generators-variants/GeneratorVariantShowcase";

const Skeleton = () => <div className="h-[420px] rounded-out bg-white/[.03] animate-pulse" aria-hidden="true" />;

// Cada gerador é um chunk separado e só é baixado quando o usuário chega à seção
const PANELS: Record<string, React.ComponentType> = {
  gargantua: dynamic(() => import("@/app/components/GargantuaBlackHole/GargantuaBlackHoleCustomizer"), { ssr: false, loading: Skeleton }),
  glass: dynamic(() => import("@/app/components/Gradient/FrostedGlassBackground"), { ssr: false, loading: Skeleton }),
  nebula: dynamic(() => import("@/app/components/NebulaEffect/NebulaEffect"), { ssr: false, loading: Skeleton }),
};

const VISUAL_META: Record<string, { img: string; tag: string; accent: string }> = {
  gargantua: { img: "/nebula2.png", tag: "Video · Hue Shift", accent: "#ff9d2e" },
  glass: { img: "/cubo.png", tag: "Blur · CSS", accent: "#38bdf8" },
  nebula: { img: "/nebula1.png", tag: "3D Spin · Glow", accent: "#c084fc" },
};

export default function GeneratorsSection() {
  const [activeId, setActiveId] = useState(GENERATORS[0].id);
  const [armed, setArmed] = useState(false);
  const ref = useRef<HTMLElement>(null);

  const enriched: GeneratorMeta[] = useMemo(
    () =>
      GENERATORS.map((g) => ({
        ...g,
        ...(VISUAL_META[g.id] ?? { img: "/cubo.png", tag: "Live", accent: "#ff9d2e" }),
      })),
    []
  );

  // Só monta o gerador quando a seção chega perto da tela (evita JS/CPU no load inicial)
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setArmed(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setArmed(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const renderPanel = (id: string) => {
    const Panel = PANELS[id] ?? PANELS[GENERATORS[0].id];
    return armed ? <Panel key={id} /> : <Skeleton />;
  };

  return (
    <section id="generators" ref={ref} className="w-full max-w-[1440px] mt-[110px] scroll-mt-[24px]" aria-labelledby="generators-title">
      <GeneratorVariantWorkbench
        generators={enriched}
        activeId={activeId}
        onSelect={setActiveId}
        renderPanel={renderPanel}
      />
    </section>
  );
}
