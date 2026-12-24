import { portfolioMarkdown } from "@/lib/agent-content";

export function GET(request: Request) {
  const locale = new URL(request.url).searchParams.get("locale") === "ar" ? "ar" : "en";
  return new Response(portfolioMarkdown(locale), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=300",
      Vary: "Accept",
      Link: '</llms.txt>; rel="describedby"; type="text/plain"',
    },
  });
}
