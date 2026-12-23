import { NextRequest, NextResponse } from "next/server";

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

  if (request.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/en", request.url), 308);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|api/).*)"],
};
