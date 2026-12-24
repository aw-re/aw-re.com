import Link from "next/link";
import { companyContact } from "@/data/contact";
import { tr } from "@/data/site";
import { PageSchema } from "@/components/seo";
import { PageHero } from "@/components/ui";
import { getLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const l = await getLocale(params);
  return pageMetadata(l, "/terms", tr(l, "Terms and Privacy", "الشروط والخصوصية"),
    tr(l, "Website terms and information about project enquiries.", "شروط الموقع ومعلومات حول استفسارات المشاريع."));
}

export default async function Terms({ params }: { params: Promise<{ locale: string }> }) {
  const l = await getLocale(params);
  const title = tr(l, "Terms and Privacy", "الشروط والخصوصية");
  return <>
    <PageSchema locale={l} path="/terms" name={title}
      description={tr(l, "Website use and contact information.", "استخدام الموقع ومعلومات التواصل.")} />
    <PageHero eyebrow={tr(l, "SITE INFORMATION", "معلومات الموقع")} title={title}
      description={tr(l, "Information about using this website and contacting AW-RE Tech.", "معلومات عن استخدام الموقع والتواصل مع أوري تك.")} />
    <section className="container case-content">
      <div>
        <h2>{tr(l, "Website use", "استخدام الموقع")}</h2>
        <p>{tr(l, "This website provides general information about AW-RE Tech, its services and selected projects. Project illustrations are conceptual. Service engagements are subject to separately agreed terms.",
          "يقدم الموقع معلومات عامة عن أوري تك وخدماتها ومشاريع مختارة. الرسومات توضيحية. تخضع اتفاقيات الخدمات لشروط يتم الاتفاق عليها بصورة منفصلة.")}</p>
        <h2>{tr(l, "Contact information", "معلومات التواصل")}</h2>
        <p>{tr(l, "When you submit an enquiry, the information you provide is used to respond to your request. The contact form uses Resend for email delivery. Please avoid including sensitive information.",
          "عند إرسال استفسار، تُستخدم المعلومات التي تقدمها للرد على طلبك. يستخدم نموذج التواصل خدمة Resend لإرسال البريد. يرجى تجنب إدراج معلومات حساسة.")}</p>
        <p>{tr(l, "For questions about your information, contact", "للأسئلة المتعلقة بمعلوماتك، تواصل عبر")}{" "}
          <a href={`mailto:${companyContact.email}`}>{companyContact.email}</a>.
        </p>
        <Link href={`/${l}/contact`}>{tr(l, "Contact page", "صفحة التواصل")}</Link>
      </div>
    </section>
  </>;
}
