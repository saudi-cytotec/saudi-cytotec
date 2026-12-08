import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_RAW,
  whatsappUrlWithText,
} from "../data/conversion";

const IMAGE = "/images/adwiyat-ijhad-alhaml-saudi-arabia-cytotec-misoprostol.webp";
const CONTACT_URL = whatsappUrlWithText(
  "استفسار تحريري عام عن المعلومات الطبية المنشورة في موقع سعودي إرساء",
);

/**
 * Shared image/contact banners rendered by Layout on every public route,
 * including articles, About, static information and the homepage.
 * WhatsApp is for general editorial questions only; no medicine sales,
 * sourcing, prescriptions or individual treatment advice.
 */
export function SitewideTopImageBanner() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-4">
      <a
        href={CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصلي عبر واتساب للاستفسارات التحريرية العامة عن المعلومات الطبية"
        className="group block overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a]"
      >
        <img
          src={IMAGE}
          srcSet="/images/adwiyat-ijhad-alhaml-saudi-arabia-cytotec-misoprostol-768.webp 768w, /images/adwiyat-ijhad-alhaml-saudi-arabia-cytotec-misoprostol.webp 1732w"
          sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1280px) calc(100vw - 32px), 1200px"
          alt="دليل توعوي عن أدوية إجهاض الحمل في السعودية وحبوب الإجهاض والمعلومات الطبية المرتبطة بها"
          width={1732}
          height={908}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          className="max-h-52 w-full object-contain sm:max-h-60"
        />
      </a>
    </div>
  );
}

export function SitewideBottomWhatsAppBanner() {
  return (
    <aside className="mx-auto my-10 w-full max-w-7xl px-4" aria-label="قناة التواصل عبر واتساب">
      <a
        href={CONTACT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 overflow-hidden rounded-2xl border border-[#bbf7d0] bg-gradient-to-l from-[#f0fdf4] to-white p-3 shadow-sm transition hover:shadow-md sm:gap-5 sm:p-4"
        aria-label={`واتساب ${WHATSAPP_NUMBER_DISPLAY} للاستفسارات التحريرية العامة`}
      >
        <img
          src={IMAGE}
          srcSet="/images/adwiyat-ijhad-alhaml-saudi-arabia-cytotec-misoprostol-768.webp 768w, /images/adwiyat-ijhad-alhaml-saudi-arabia-cytotec-misoprostol.webp 1732w"
          sizes="144px"
          alt=""
          width={220}
          height={116}
          loading="lazy"
          decoding="async"
          className="h-16 w-24 shrink-0 rounded-xl bg-white object-contain sm:h-20 sm:w-36"
        />
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-extrabold text-[#0a4a33] sm:text-base">
            استفسارات عامة عبر واتساب
          </span>
          <span className="mt-1 block text-xs leading-6 text-[#4a6359]">
            للتواصل التحريري حول المعلومات المنشورة فقط — لا بيع أدوية ولا وصفات فردية
          </span>
          <span dir="ltr" className="mt-1 block font-mono text-sm font-bold text-[#0f6b4a]">
            {WHATSAPP_NUMBER_DISPLAY} · {WHATSAPP_NUMBER_RAW}
          </span>
        </span>
        <span className="shrink-0 rounded-full bg-[#16a34a] px-3 py-2 text-xs font-bold text-white transition group-hover:bg-[#15803d] sm:px-5 sm:text-sm">
          واتساب
        </span>
      </a>
    </aside>
  );
}
