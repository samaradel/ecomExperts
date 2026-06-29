import { resolveAssetUrl, resolveProductImageUrl } from '../utils/assetUrls';

interface ProductImageProps {
  productId: string;
  src?: string;
  className?: string;
}

export default function ProductImage({
  productId,
  src,
  className = 'w-24 h-24',
}: ProductImageProps) {
  const resolvedSrc = resolveAssetUrl(src) ?? resolveProductImageUrl(productId);

  if (!resolvedSrc) {
    return (
      <div className={`bg-surface-muted flex items-center justify-center rounded-lg ${className}`}>
        <span className="text-foreground-subtle text-xs font-semibold">Security Asset</span>
      </div>
    );
  }

  return <img src={resolvedSrc} alt="" className={className} />;
}
