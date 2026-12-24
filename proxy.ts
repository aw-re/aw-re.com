import { NextRequest, NextResponse } from "next/server";
import { prefersMarkdown } from "@/lib/accept";

/**
 * Multi-app subdomain router hosted directly inside aw-re.com (zero extra hosting slots).
 * To host any future AW-RE app on `<name>.aw-re.com`, drop its static files under
 * `public/apps/<name>/` and add its hostname entry below.
 */
const APP_SUBDOMAINS: Record<string, string> = {
  "ejarati.aw-re.com": "ejarati",
  "www.ejarati.aw-re.com": "ejarati",
};

export function proxy(request: NextRequest) {
  const rawHost = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    ""
  )
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "");

  const appFolder = APP_SUBDOMAINS[rawHost];
  if (appFolder) {
    const pathname = request.nextUrl.pathname;
    if (!pathname.startsWith(`/apps/${appFolder}/`)) {
      const targetPath =
        pathname === "/" || pathname === ""
          ? `/apps/${appFolder}/index.html`
          : pathname === "/privacy-policy"
            ? `/apps/${appFolder}/privacy-policy.html`
            : `/apps/${appFolder}${pathname}`;
      const url = request.nextUrl.clone();
      url.pathname = targetPath;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  const pathname = request.nextUrl.pathname;
  if (pathname === "/" || pathname === "/en" || pathname === "/ar") {
    const locale = pathname === "/ar" ? "ar" : "en";
    const url = request.nextUrl.clone();
    if (prefersMarkdown(request.headers.get("accept") ?? "")) {
      url.pathname = "/api/markdown";
      url.searchParams.set("locale", locale);
    } else if (pathname === "/") {
      url.pathname = "/en";
    }
    const response = url.pathname === pathname ? NextResponse.next() : NextResponse.rewrite(url);
    response.headers.set("Link", '</llms.txt>; rel="describedby"; type="text/plain", </api/markdown?locale=' + locale + '>; rel="alternate"; type="text/markdown"');
    response.headers.set("Vary", "Accept, RSC, Next-Router-State-Tree, Next-Router-Prefetch, Next-Router-Segment-Prefetch");
    return response;
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api/).*)"],
};
