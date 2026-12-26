import type { Locale } from "@/data/site";

export default function HomeHeroTitle({ title, locale }: { title: string; locale: Locale }) {
  return (
    <>
      <div className="studio-label">
        {locale === "ar" ? "البرمجيات والذكاء الاصطناعي" : "Software & AI engineering"}
      </div>
      <h1>{title}</h1>
    </>
  );
}
