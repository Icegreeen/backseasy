import GrevidyVariantInteractive from "./grevidy-variants/GrevidyVariantInteractive";
import GrevidyVariantRibbon from "./grevidy-variants/GrevidyVariantRibbon";

export type GrevidyVariant = "interactive" | "ribbon" | "b" | "b2";

export default function GrevidyCta({ variant = "interactive" }: { variant?: GrevidyVariant }) {
  if (variant === "ribbon") {
    return (
      <section className="w-full max-w-[1440px] mt-[56px]" aria-label="Grevidy desktop templates">
        <GrevidyVariantRibbon />
      </section>
    );
  }

  return (
    <section className="w-full max-w-[1440px] mt-[110px]" aria-labelledby="grevidy-title">
      <GrevidyVariantInteractive />
    </section>
  );
}
