const assetModules = import.meta.glob<string>('../assets/**/*.png', {
  eager: true,
  query: '?url',
  import: 'default',
});

const assetUrlByKey = new Map<string, string>();

for (const [path, url] of Object.entries(assetModules)) {
  const key = path.replace('../assets/', '');
  assetUrlByKey.set(key, url);
}

function normalizeAssetKey(key: string): string {
  return key.replace(/^\/assets\//, '').replace(/^assets\//, '');
}

export function resolveAssetUrl(key?: string): string | undefined {
  if (!key) return undefined;
  return assetUrlByKey.get(normalizeAssetKey(key));
}

export function resolveProductImageUrl(productId: string): string | undefined {
  return resolveAssetUrl(`${productId}.png`);
}

export function resolveVariantSwatchUrl(variantImageKey?: string): string | undefined {
  if (!variantImageKey) return undefined;
  const normalized = normalizeAssetKey(variantImageKey);
  const swatchKey = normalized.replace(/^variants\//, 'options/');
  return resolveAssetUrl(swatchKey) ?? resolveAssetUrl(variantImageKey);
}
