import type { Metadata } from "next";
import GeneratorShell from "@/components/GeneratorShell";
import GargantuaBlackHoleCustomizer from "@/app/components/GargantuaBlackHole/GargantuaBlackHoleCustomizer";

export const metadata: Metadata = {
  title: "Gargantua Black Hole Video Background Generator",
  description:
    "Recolor Backseasy's signature animated Gargantua Black Hole background with live hue, warmth, glow, and speed controls. Download the WebM and copy React or HTML code.",
  alternates: { canonical: "https://backseasy.com/gargantua-black-hole/" },
};

export default function GargantuaBlackHolePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Backseasy Gargantua Black Hole Background Generator",
    url: "https://backseasy.com/gargantua-black-hole/",
    applicationCategory: "DesignApplication",
    operatingSystem: "Any (web browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    isAccessibleForFree: true,
    description:
      "Interactive animated Gargantua Black Hole video background generator with live hue shift, saturation, glow, tilt, speed controls, WebM download and React/HTML export.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <GeneratorShell
        id="gargantua"
        title="Gargantua Black Hole"
        description="Backseasy's signature animated black hole background. Shift its color palette, tune glow, tilt and speed, download the loop and copy the code."
      >
        <GargantuaBlackHoleCustomizer />
      </GeneratorShell>
    </>
  );
}
