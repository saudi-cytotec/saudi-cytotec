import { IconHeartPulse } from "./icons";

export const LOGO_SRC = "/images/saudiersaa-logo.webp";
export const LOGO_ALT = "شعار سعودي إرساء للمعلومات الصحية";

export function Wordmark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <span className={`leading-none ${className}`}>
      <span dir="ltr" className="block font-display text-[1.25rem] font-extrabold tracking-tight sm:text-[1.4rem]">
        <span className={tone === "light" ? "text-white" : "text-accent"}>saudi</span>
        <span className={tone === "light" ? "text-white/90" : "text-brand"}>ersaa</span>
      </span>
      <span className={`mt-1 block text-[10px] font-semibold ${tone === "light" ? "text-white/75" : "text-ink-soft"}`}>
        معلومات صحية موثوقة
      </span>
    </span>
  );
}

/** Always-visible compact brand mark; does not rely on a blank image asset. */
export function BrandLogo({
  className = "h-14",
  plateClass = "rounded-xl",
  tone = "dark",
}: {
  className?: string;
  plateClass?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={`inline-flex min-w-[4.2rem] items-center justify-center gap-1.5 overflow-hidden border border-brand/10 bg-white px-2.5 py-2 shadow-sm ${plateClass} ${className}`}
      aria-label={LOGO_ALT}
    >
      <IconHeartPulse className="h-6 w-6 shrink-0 text-accent" />
      <Wordmark tone={tone} />
    </span>
  );
}
