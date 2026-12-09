/**
 * Resolves public-folder asset paths so they work both in local root dev (`/`)
 * and subpath deployments such as GitHub Pages (`/<repo-name>/`).
 */
export function resolvePublicAssetUrl(url: string): string {
  if (!url) return '';
  if (/^(data:|blob:|https?:\/\/)/i.test(url)) {
    return url;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (normalizedBase !== '/' && url.startsWith(normalizedBase)) {
    return url;
  }
  const cleanPath = url.startsWith('/') ? url.slice(1) : url;
  return `${normalizedBase}${cleanPath}`;
}
