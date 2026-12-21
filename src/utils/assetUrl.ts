export function assetUrl(path: string): string {
  if (!path || path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.startsWith('/') ? path.slice(1) : path;
  if (cleanBase !== '/' && cleanPath.startsWith(cleanBase.slice(1))) {
    return `/${cleanPath}`;
  }
  return `${cleanBase}${cleanPath}`;
}
