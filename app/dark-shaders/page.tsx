import type { Metadata } from "next";
import GeneratorShell from "@/components/GeneratorShell";
import DarkShadersStudio from "@/app/components/DarkShaders/DarkShadersStudio";
import { DARK_SHADER_ITEMS } from "@/app/components/DarkShaders/shaders";

export const metadata: Metadata = {
  title: "Dark WebGL & Canvas Background Generators (32 Free Shaders)",
  description:
    "Customize 32 ultra-dark 60fps WebGL & Canvas 2D backgrounds — Light Slit, Eclipse, Orbital Ring, Obsidian Caustics, Hero Crown, Brushed Titanium, Pulsar Jet, Silk Moiré & more. Export standalone React + Tailwind code without Three.js.",
  alternates: { canonical: "https://backseasy.com/dark-shaders/" },
};

export default function DarkShadersPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Backseasy Dark Shaders Studio",
    url: "https://backseasy.com/dark-shaders/",
    applicationCategory: "DesignApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isAccessibleForFree: true,
    description:
      "32 zero-dependency 60fps WebGL/GLSL and Canvas 2D ultra-dark background generators with standalone React, Next.js and Tailwind code export.",
    featureList: DARK_SHADER_ITEMS.map((item) => `${item.name} (${item.engine}) — ${item.desc}`),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <GeneratorShell
        id="darkshaders"
        title="Dark Shaders Studio"
        description="32 ultra-dark, zero-dependency 60fps backgrounds built in native WebGL and Canvas 2D. Customize uniforms live and export standalone React + Tailwind components without Three.js."
      >
        <DarkShadersStudio />
      </GeneratorShell>
    </>
  );
}
