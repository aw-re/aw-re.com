import { serviceDetails } from "@/data/service-details";
import { companyContact } from "@/data/contact";
import { developerProfile, developerProfilePath } from "@/data/developer-profile";
import { projects, services, t, tr, type Locale } from "@/data/site";
import { defaultDescription } from "@/lib/metadata";
import { projectPath, publicUrl, servicePath } from "@/lib/site-urls";

export const dynamic = "force-static";

function linksFor(locale: Locale) {
  return [
    `## ${tr(locale, "English resources", "مصادر باللغة العربية")}`,
    "",
    `- [${tr(locale, "Terms and privacy", "الشروط والخصوصية")}](${publicUrl(locale, "/terms")})`,
    `- Email: [${companyContact.email}](mailto:${companyContact.email})`,
    `- Phone: [${companyContact.phone}](tel:${companyContact.phone})`,
    `- [${tr(locale, "About AW-RE Tech", "عن أوري تك")}](${publicUrl(locale, "/about")})`,
    `- [${t(locale, developerProfile.name)}](${publicUrl(locale, developerProfilePath)}): ${t(locale, developerProfile.role)}. ${t(locale, developerProfile.bio)}`,
    ...services.map(({ slug }) => {
      const detail = serviceDetails[slug];
      return `- [${t(locale, detail.title)}](${publicUrl(locale, servicePath(slug))}): ${t(locale, detail.description)}`;
    }),
    ...projects.map((project) =>
      `- [${t(locale, project.name)}](${publicUrl(locale, projectPath(project.slug))}): ${t(locale, project.description)}`,
    ),
    `- [${tr(locale, "Contact", "التواصل")}](${publicUrl(locale, "/contact")})`,
  ].join("\n");
}

export function GET() {
  const content = [
    "# AW-RE Tech (أوري تك)",
    "",
    `> ${defaultDescription("en")}`,
    "",
    defaultDescription("ar"),
    "",
    linksFor("en"),
    "",
    linksFor("ar"),
    "",
  ].join("\n");
  return new Response(content, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
