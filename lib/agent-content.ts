import { companyContact } from "@/data/contact";
import { projects, services, t, tr, type Locale } from "@/data/site";
import { defaultDescription } from "@/lib/metadata";
import { projectPath, publicUrl, servicePath, siteOrigin } from "@/lib/site-urls";

export function portfolioProfile(locale: Locale = "en") {
  return {
    name: "AW-RE Tech",
    description: defaultDescription(locale),
    location: tr(locale, "Sana’a, Yemen", "صنعاء، اليمن"),
    email: companyContact.email,
    phone: companyContact.phone,
    about: publicUrl(locale, "/about"),
    contact: publicUrl(locale, "/contact"),
  };
}

export function portfolioServices(locale: Locale = "en") {
  return services.map((s) => ({
    slug: s.slug, name: t(locale, s.name), description: t(locale, s.description),
    url: publicUrl(locale, servicePath(s.slug)),
  }));
}

export function portfolioProjects(locale: Locale = "en") {
  return projects.map((p) => ({
    slug: p.slug, name: t(locale, p.name), description: t(locale, p.description),
    url: publicUrl(locale, projectPath(p.slug)),
  }));
}

export function portfolioMarkdown(locale: Locale = "en") {
  const profile = portfolioProfile(locale);
  return [
    "# AW-RE Tech", "", profile.description, "",
    `## ${tr(locale, "Services", "الخدمات")}`, "",
    ...portfolioServices(locale).map((s) => `- [${s.name}](${s.url}): ${s.description}`),
    "", `## ${tr(locale, "Projects", "المشاريع")}`, "",
    ...portfolioProjects(locale).map((p) => `- [${p.name}](${p.url}): ${p.description}`),
    "", `## ${tr(locale, "Contact and information", "التواصل والمعلومات")}`, "",
    `- [About](${profile.about})`, `- [Contact](${profile.contact})`,
    `- [Terms and privacy](${publicUrl(locale, "/terms")})`,
    `- Email: [${profile.email}](mailto:${profile.email})`,
    `- Phone: [${profile.phone}](tel:${profile.phone})`,
    `- [Agent index](${siteOrigin}/llms.txt)`, "",
  ].join("\n");
}

const localeSchema = { type: "string", enum: ["en", "ar"], description: "Response language, defaults to en." };
const inputSchema = { type: "object", properties: { locale: localeSchema }, additionalProperties: false };
export const agentTools = [
  { name: "get_company_profile", description: "Read AW-RE Tech company and public contact details.", inputSchema,
    execute: (locale: Locale) => portfolioProfile(locale) },
  { name: "list_services", description: "List AW-RE Tech services and their page URLs.", inputSchema,
    execute: (locale: Locale) => portfolioServices(locale) },
  { name: "list_projects", description: "List featured AW-RE Tech projects and their page URLs.", inputSchema,
    execute: (locale: Locale) => portfolioProjects(locale) },
];

export function validToolArgs(value: unknown): value is { locale?: Locale } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const args = value as Record<string, unknown>;
  return Object.keys(args).every((key) => key === "locale") &&
    (args.locale === undefined || args.locale === "en" || args.locale === "ar");
}
