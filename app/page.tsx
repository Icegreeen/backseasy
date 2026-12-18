import getProjectMetadata from "@/components/projects/getProjectMetadata";
import type { Metadata } from "next";
import EditorialHero from "@/components/home/EditorialHero";
import BackgroundIndex from "@/components/home/BackgroundIndex";
import DarkShadersSection from "@/components/home/DarkShadersSection";
import CollectionShelves from "@/components/home/CollectionShelves";
import SupportCta from "@/components/home/SupportCta";
import GrevidyCta from "@/components/home/GrevidyCta";
import GeneratorsSection from "@/components/home/GeneratorsSection";
import { CATEGORY_LABELS, CATEGORY_ORDER, TRENDING_SLUGS } from "@/components/home/data";

export const metadata: Metadata = {
  title: { absolute: "CSS Background Generator: Free Animated Backgrounds & WebGL Shaders | Backseasy" },
  description:
    "Free CSS background generator and animated background maker. Copy 75+ CSS, Tailwind & SVG backgrounds plus 32 zero-dependency 60fps WebGL dark shaders and glassmorphism. No sign-up.",
  alternates: { canonical: "https://backseasy.com/" },
};

export default function Home() {
  const allProjects = getProjectMetadata();

  const categories = CATEGORY_ORDER.filter((type) => allProjects.some((p) => p.type === type)).map((type) => ({
    type,
    label: CATEGORY_LABELS[type] ?? type,
  }));

  const bySlug = new Map(allProjects.map((p) => [p.slug, p]));
  const trending = TRENDING_SLUGS.map((slug) => bySlug.get(slug)).filter((p): p is NonNullable<typeof p> => !!p);

  const webAppStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "Backseasy",
    "description": "Free WebGL shader and CSS background generator for web designers and developers. 32 zero-dependency 60fps GLSL dark shaders, animated black hole, glassmorphism and 75+ copy-ready backgrounds.",
    "url": "https://backseasy.com/",
    "applicationCategory": "DesignApplication",
    "operatingSystem": "Any (web browser)",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "featureList": [
      "32 zero-dependency 60fps WebGL & Canvas 2D dark shaders",
      "Standalone React/Next.js + Tailwind code export (no Three.js)",
      "Animated Gargantua Black Hole background customizer",
      "Frosted Glass glassmorphism CSS generator",
      "Nebula Spin animated background generator",
      "75+ free copy-paste CSS, Tailwind and SVG backgrounds"
    ],
    "creator": { "@type": "Person", "name": "Flavio Aquila", "url": "https://github.com/Icegreeen" },
    "publisher": { "@type": "Organization", "name": "Backseasy", "url": "https://backseasy.com/", "logo": "https://backseasy.com/logo.png" },
    "inLanguage": "en-US",
    "isAccessibleForFree": true
  };

  const collectionStructuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Backseasy Background Collection",
    "description": "Free collection of customizable backgrounds for web designers and developers",
    "url": "https://backseasy.com/",
    "mainEntity": {
      "@type": "ItemList",
      "numberOfItems": allProjects.length,
      "itemListElement": trending.map((project, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://backseasy.com/projects/${project.slug}/`,
        "name": project.title,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppStructuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionStructuredData) }}
      />

      <EditorialHero total={allProjects.length} categories={categories.length} latest={allProjects.reduce((m, p) => (p.date > m ? p.date : m), "")} />
      <BackgroundIndex projects={allProjects} total={allProjects.length} />
      <GrevidyCta variant="ribbon" />
      <DarkShadersSection />
      <CollectionShelves projects={allProjects} categories={categories} total={allProjects.length} />
      {/*SupportCta */}
      <GeneratorsSection />
      <GrevidyCta variant="interactive" />
    </>
  );
}
