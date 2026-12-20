/**
 * Resolve an internal path against Astro's configured `base`.
 * Keeps links working both locally (base "/") and on GitHub Pages project sites
 * (base "/treasury_portfolio/").
 */
export function href(path = "/"): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = (import.meta.env.BASE_URL || "/").replace(/\/$/, "");
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}` || "/";
}

export function isActive(pathname: string, target: string): boolean {
  const normalized = target.replace(/\/$/, "") || "/";
  const current = pathname.replace(/\/$/, "") || "/";

  if (normalized === "/") return current === "/" || current === "";
  return current === normalized || current.startsWith(`${normalized}/`);
}
