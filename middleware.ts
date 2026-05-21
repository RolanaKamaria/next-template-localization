import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const locales = ["en", "ar"];
const defaultLocale = "en";

const protectedRoutes = ["/dashboard"];

export async function middleware(request: NextRequest) {
  const { pathname, origin } = request.nextUrl;

  // Don't interfere with API requests, JSON/XHR, or non-HTML fetches
  if (pathname.startsWith("/api")) return NextResponse.next();
  const accept = request.headers.get("accept") || "";
  const isJson = accept.includes("application/json") || accept.includes("text/event-stream");
  const isHtml = accept.includes("text/html");
  if (isJson && !isHtml) {
    return NextResponse.next();
  }

  const tokenCookie =
    request.cookies.get("__Secure-next-auth.session-token") ??
    request.cookies.get("next-auth.session-token");
  const token = tokenCookie ? tokenCookie.value : null;

  const pathSegments = pathname.split("/").filter(Boolean);
  const firstSegment = pathSegments[0];

  // If the request targets a locale-prefixed API route (e.g. /ar/api/...),
  // rewrite it to the root API route so API handlers (app/api/...) are reached.
  if (firstSegment && locales.includes(firstSegment) && pathSegments[1] === "api") {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(`/${firstSegment}`, "");
    return NextResponse.rewrite(url);
  }

  if (firstSegment === "ad" && pathSegments.length === 1) {
    return NextResponse.redirect(new URL("/", origin));
  }

  let lang = defaultLocale;
  let basePath = pathname;

  const isValidLocale = locales.includes(firstSegment);

  // If the request is already for the not-found page, allow it to continue
  if (pathSegments[1] === "not-found") {
    return NextResponse.next();
  }

  if (firstSegment && !isValidLocale) {
    if (firstSegment.length === 2) {
      // Unknown two-letter locale -> fall back to root (default lang)
      return NextResponse.redirect(new URL("/", origin));
    }
    // For other unknown paths (e.g. /about on en), let it fall through to default lang handling below
  }

  if (isValidLocale) {
    lang = firstSegment;
    basePath = "/" + pathSegments.slice(1).join("/");
    if (basePath === "/") basePath = "";
  } else {
    lang = defaultLocale;
    basePath = pathname;
  }

  // Hide explicit /en except when rendering the not-found page
  if (lang === defaultLocale && firstSegment === defaultLocale && basePath !== "/not-found") {
    const cleanPath = basePath || "/";
    return NextResponse.redirect(new URL(cleanPath, origin));
  }

  const isProtectedRoute = protectedRoutes.some(
    (route) => basePath === route || basePath.startsWith(route + "/"),
  );

  if (isProtectedRoute && !token) {
    const loginPath = lang === "ar" ? "/ar" : "/";
    return NextResponse.redirect(new URL(loginPath, origin));
  }

  if (lang === defaultLocale) {
    const internalPath = `/${defaultLocale}${pathname}`;
    return NextResponse.rewrite(new URL(internalPath, origin));
  } else {
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/((?!_next|favicon.ico|api|.*\\..*).*)"],
};
