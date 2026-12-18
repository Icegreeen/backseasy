import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DARK_SHADER_ITEMS } from "@/app/components/DarkShaders/shaders";
import DarkShadersStudio from "@/app/components/DarkShaders/DarkShadersStudio";
import GrevidyCta from "@/components/home/GrevidyCta";
import { fraunces, jetbrains } from "@/components/home/fonts";

export const dynamicParams = false;

export function generateStaticParams() {
  return DARK_SHADER_ITEMS.map((item) => ({ slug: item.id }));
}

const findShader = (slug: string) => DARK_SHADER_ITEMS.find((item) => item.id === slug);

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const item = findShader(params.slug);
  if (!item) return {};
  const url = `https://backseasy.com/dark-shaders/${item.id}/`;
  const title = `${item.name} ${item.engine} Background Generator (Free React & Tailwind)`;
  const description = `${item.desc} Customize colors, speed, intensity, scale & mouse reactivity live, then copy standalone React/Next.js + Tailwind code with zero dependencies.`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Backseasy",
      type: "website",
      images: [{ url: "https://backseasy.com/backseasySEO.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["https://backseasy.com/backseasySEO.png"],
    },
  };
}

export default function ShaderDetailPage({ params }: { params: { slug: string } }) {
  const item = findShader(params.slug);
  if (!item) notFound();

  const url = `https://backseasy.com/dark-shaders/${item.id}/`;
  const others = DARK_SHADER_ITEMS.filter((s) => s.id !== item.id);

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: `${item.name} — Backseasy ${item.engine} Background Generator`,
      url,
      applicationCategory: "DesignApplication",
      operatingSystem: "Any (web browser)",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      isAccessibleForFree: true,
      description: item.desc,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://backseasy.com/" },
        { "@type": "ListItem", position: 2, name: "Dark Shaders", item: "https://backseasy.com/dark-shaders/" },
        { "@type": "ListItem", position: 3, name: item.name, item: url },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      <div className="w-full max-w-[1440px] mt-[56px]">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-8 text-[13px] text-white/50 mb-24">
          <Link href="/" className="hover:text-white">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/dark-shaders/" className="hover:text-white">Dark Shaders</Link>
          <span aria-hidden="true">/</span>
          <span className="text-white/80">{item.name}</span>
        </nav>

        <h1 className={`${fraunces.className} text-[clamp(40px,6.4vw,92px)] leading-[0.98] tracking-[-0.04em]`}>
          {item.name}
        </h1>
        <p className="mt-24 max-w-[660px] text-[18px] leading-[1.6] text-white/70">{item.desc}</p>
        <p className={`${jetbrains.className} mt-12 text-[12px] text-white/45`}>
          {item.engine} · 60fps · zero dependencies · no Three.js · React / Next.js + Tailwind export
        </p>

        <div className="mt-[36px] min-w-0 rounded-24 border border-[#ff9d2e]/25 bg-black/55 backdrop-blur-xl p-[18px] sm:p-24">
          <DarkShadersStudio initialId={item.id} />
        </div>

        <GrevidyCta variant="ribbon" />

        {/* Internal SEO links to all 31 sibling shader pages */}
        <section className="mt-[80px] border-t border-stroke-1 pt-[32px]" aria-labelledby="more-shaders">
          <h2 id="more-shaders" className={`${fraunces.className} text-[clamp(26px,3vw,38px)] tracking-[-0.03em] mb-24`}>
            All dark shaders
          </h2>
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-12">
            {others.map((s) => (
              <li key={s.id}>
                <Link
                  href={`/dark-shaders/${s.id}/`}
                  className="group flex h-full flex-col gap-[4px] rounded-out border border-stroke-1 px-16 py-12 hover:border-[#ff9d2e]/50 hover:bg-[#ff9d2e]/[0.04] duration-200"
                >
                  <span className="flex items-center justify-between gap-8">
                    <b className="text-[15px] font-medium text-white group-hover:text-[#ff9d2e] transition-colors">
                      {s.name}
                    </b>
                    <span className={`${jetbrains.className} text-[10px] text-white/40`}>{s.engine}</span>
                  </span>
                  <span className="text-[12px] text-white/50 line-clamp-2">{s.desc}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
