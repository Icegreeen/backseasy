import type { Metadata } from "next";
import GrevidyCta from "@/components/home/GrevidyCta";

export const metadata: Metadata = { title: "CTA preview", robots: { index: false, follow: false } };

export default function CtaPreview() {
  return (
    <>
      {(["b", "b2"] as const).map((v) => (
        <div key={v} className="w-full mb-[40px]">
          <p className="text-white/40 text-[12px] mb-8">Variant {v.toUpperCase()}</p>
          <GrevidyCta variant={v} />
        </div>
      ))}
    </>
  );
}
