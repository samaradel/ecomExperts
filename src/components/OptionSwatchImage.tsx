import { resolveAssetUrl, resolveVariantSwatchUrl } from '../utils/assetUrls';

interface OptionSwatchImageProps {
  image: string;
  label: string;
  className?: string;
}

export default function OptionSwatchImage({ image, label, className = 'h-5 w-5' }: OptionSwatchImageProps) {
  const src = resolveVariantSwatchUrl(image) ?? resolveAssetUrl(image);

  if (!src) {
    return (
      <span className={`flex-shrink-0 ${className}`} aria-hidden />
    );
  }

  return (
    <img src={src} alt={label} className={`flex-shrink-0 object-contain ${className}`}
    />
  );
}
