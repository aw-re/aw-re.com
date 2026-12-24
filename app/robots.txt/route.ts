import { siteOrigin } from "@/lib/site-urls";

export const dynamic = "force-static";
export function GET() {
  return new Response([
    "User-agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "Disallow: /api/",
    "Allow: /api/markdown",
    "Allow: /api/mcp",
    "",
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    "",
  ].join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
