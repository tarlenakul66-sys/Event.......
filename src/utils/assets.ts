export function resolveAssetUrl(assetPath: string, baseUrl?: string): string {
  if (!assetPath) return assetPath;
  if (/^(https?:|data:|blob:)/i.test(assetPath)) return assetPath;

  const clean = assetPath.replace(/^\/+/, '');
  const metaEnv =
    typeof import.meta !== 'undefined'
      ? (import.meta as unknown as { env?: { BASE_URL?: string } }).env
      : undefined;
  const resolvedBase = baseUrl ?? metaEnv?.BASE_URL ?? './';

  if (!resolvedBase || resolvedBase === './' || resolvedBase === '.') {
    return `./${clean}`;
  }
  const normalizedBase = resolvedBase.endsWith('/') ? resolvedBase : `${resolvedBase}/`;
  return `${normalizedBase}${clean}`;
}
