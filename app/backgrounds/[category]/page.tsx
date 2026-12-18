import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import getProjectMetadata from "@/components/projects/getProjectMetadata";
import ProjectCard from "@/components/home/ProjectCard";
import GrevidyCta from "@/components/home/GrevidyCta";
import { CATEGORIES } from "@/components/home/data";
import { fraunces, jetbrains } from "@/components/home/fonts";

export const dynamicParams = false;

export function generateStaticParams() {
  const all = getProjectMetadata();
  return CATEGORIES.filter((c) => all.some((p) => p.type === c.type)).map((c) => ({ category: c.slug }));
}

const find = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const cat = find(params.category);
  if (!cat) return {};
  const url = `https://backseasy.com/backgrounds/${cat.slug}/`;
  return {
    title: `${cat.title} - Free Download`,
    description: cat.blurb,
    alternates: { canonical: url },
    openGraph: {
      title: cat.title,
      description: cat.blurb,
      url,
      siteName: "Backseasy",
      type: "website",
      images: [{ url: "https://backseasy.com/backseasySEO.png", width: 1200, height: 630, alt: cat.title }],
    },
    twitter: { card: "summary_large_image", title: cat.title, description: cat.blurb, images: ["https://backseasy.com/backseasySEO.png"] },
  };
}

export default function CategoryPage({ params }: { params: { category: string } }) {
  const cat = find(params.category);
  if (!cat) notFound();

  const projects = getProjectMetadata()
    .filter((p) => p.type === cat.type)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  if (!projects.length) notFound();

  const others = CATEGORIES.filter((c) => c.slug !== cat.slug);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": cat.title,
      "description": cat.blurb,
      "url": `https://backseasy.com/backgrounds/${cat.slug}/`,
      "mainEntity": {
        "@type": "ItemList",
        "numberOfItems": projects.length,
        "itemListElement": projects.map((p, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "url": `https://backseasy.com/projects/${p.slug}/`,
          "name": p.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://backseasy.com/" },
        { "@type": "ListItem", "position": 2, "name": "All Backgrounds", "item": "https://backseasy.com/all_backgrounds/" },
        { "@type": "ListItem", "position": 3, "name": cat.title, "item": `https://backseasy.com/backgrounds/${cat.slug}/` },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />

      <div className="w-full max-w-[1440px] mt-[56px]">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-8 text-[13px] text-white/50 mb-24">
          <Link href="/" className="hover:text-white">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/all_backgrounds/" className="hover:text-white">All backgrounds</Link>
          <span aria-hidden="true">/</span>
          <span className="text-white/80">{cat.label}</span>
        </nav>

        <h1 className={`${fraunces.className} text-[clamp(40px,6.4vw,92px)] leading-[0.98] tracking-[-0.04em]`}>{cat.title}</h1>
        <p className="mt-24 max-w-[640px] text-[18px] leading-[1.6] text-white/70">{cat.blurb}</p>
        <p className="mt-12 text-[13px] text-white/50">{projects.length} free backgrounds</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 mt-[40px]">
          {projects.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        {/* Dark Shaders (32) + Gargantua Spotlight Banner */}
        <div className="mt-[48px] flex flex-wrap items-center justify-between gap-16 rounded-24 border border-[#ff9d2e]/30 bg-[#ff9d2e]/[0.06] backdrop-blur-md px-24 py-[20px]">
          <div className="max-w-[680px]">
            <span className={`${jetbrains.className} inline-flex items-center gap-[8px] text-[11px] uppercase tracking-[0.12em] text-[#ff9d2e]`}>
              <span className="h-[7px] w-[7px] rounded-full bg-[#ff9d2e]" />
              New · Interactive WebGL Studio
            </span>
            <h2 className="mt-[6px] text-[20px] sm:text-[22px] font-medium tracking-[-0.02em] text-white">
              Want 60fps interactive shaders? Try our 32 Dark Shaders Studio.
            </h2>
            <p className="mt-[4px] text-[13.5px] text-white/65">
              Customize colors, speed, blur &amp; mouse reactivity live — export standalone React/Next.js + Tailwind code with zero Three.js.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-[10px]">
            <Link
              href="/dark-shaders/"
              className="inline-flex items-center gap-[8px] h-[42px] px-[18px] rounded-full border border-[#ff9d2e]/60 bg-[#ff9d2e]/[0.16] text-[13.5px] font-medium text-white hover:bg-[#ff9d2e] hover:text-black transition-colors"
            >
              <span>Open 32 Dark Shaders</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="/gargantua-black-hole/"
              className="inline-flex items-center gap-[6px] h-[42px] px-16 rounded-full border border-white/15 bg-black/45 text-[13px] text-white/80 hover:border-white/30 hover:text-white transition-colors"
            >
              Gargantua Black Hole ↗
            </Link>
          </div>
        </div>

        <GrevidyCta variant="ribbon" />

        {cat.slug === "animated" && (
          <section className="mt-[70px] max-w-[760px]" aria-labelledby="animated-generator">
            <h2 id="animated-generator" className={`${fraunces.className} text-[clamp(26px,3vw,38px)] tracking-[-0.03em] mb-16`}>
              Animated CSS &amp; WebGL background generator
            </h2>
            <p className="text-[16px] leading-[1.7] text-white/65">
              Looking for a free animated background generator? Every background above is a ready-made CSS animation: pick one,
              copy the code and paste it into your site. Want to build your own? Use our live studios to create a custom WebGL shader
              or CSS background animation by adjusting colors, speed and glow, then copy the standalone React, Tailwind or CSS code.
            </p>
            <ul className="mt-16 flex flex-wrap gap-8">
              {[
                ["/dark-shaders/", "32 Dark Shaders Studio"],
                ["/gargantua-black-hole/", "Gargantua Black Hole"],
                ["/nebula-effect/", "Nebula spin generator"],
                ["/glass-effect/", "Frosted glass generator"],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex px-[16px] py-[8px] rounded-full border border-stroke-1 text-[13.5px] text-white/70 hover:text-white hover:border-white/25 duration-200"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="mt-[90px] border-t border-stroke-1 pt-[32px]" aria-labelledby="more-types">
          <h2 id="more-types" className={`${fraunces.className} text-[clamp(26px,3vw,38px)] tracking-[-0.03em] mb-24`}>
            More types
          </h2>
          <ul className="flex flex-wrap gap-8">
            {others.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/backgrounds/${c.slug}/`}
                  className="inline-flex px-[16px] py-[8px] rounded-full border border-stroke-1 text-[13.5px] text-white/70 hover:text-white hover:border-white/25 duration-200"
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
