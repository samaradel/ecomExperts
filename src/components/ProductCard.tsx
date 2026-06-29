import { useState } from 'react';
import type { Product } from '../types/product';
import OptionSwatchImage from './OptionSwatchImage';
import ProductImage from './ProductImage';
import { Minus, Plus, ExternalLink } from 'lucide-react';
import { useConfigStore } from '../store/configStore';
import { getProductVariants, getVariantImage, isPlanProduct } from '../utils/cartHelpers';
import { formatProductPrice, getDisplayComparePrice, getDisplayPrice } from '../utils/pricing';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { cart, updateQuantity, setQuantity } = useConfigStore();
  const variants = getProductVariants(product);
  const [activeVariantId, setActiveVariantId] = useState<string>(
    variants.length > 0 ? variants[0].id : 'default',
  );

  const productCart = cart[product.id] ?? {};
  const currentQuantity = productCart[activeVariantId] ?? 0;
  const hasSelection = Object.values(productCart).some((qty) => qty > 0);
  const isPlan = isPlanProduct(product);
  const maxQty = product.constraints.maxQty;
  const minQty = product.constraints.minQty;
  const isPlusDisabled = currentQuantity >= maxQty;
  const activeVariantImage = getVariantImage(product, activeVariantId);

  const togglePlan = () => {
    setQuantity(product.id, activeVariantId, hasSelection ? 0 : 1);
  };

  return (
    <div
      id={`product-card-${product.id}`}
      className={`relative flex h-full flex-col items-center gap-4 rounded-xl border p-4 transition-all duration-300 bg-white sm:flex-row sm:items-stretch sm:gap-6 sm:p-6 ${hasSelection
        ? 'border-brand-700/70'
        : 'border-transparent'
        }`}
    >
      {product.badge && (
        <span
          id={`discount-badge-${product.id}`}
          className="absolute top-4 left-4 z-10 max-w-[calc(100%-2rem)] truncate bg-brand-700 rounded-xl px-2.5 py-1 text-xs font-semibold capitalize text-white shadow-xs sm:top-5 sm:left-5"
        >
          {product.badge.label}
        </span>
      )}

      <div className={`flex-shrink-0 self-center ${product.badge ? 'mt-6 sm:mt-0' : ''}`}>
        <div className="flex h-20 w-20 items-center justify-center rounded-xl sm:h-24 sm:w-24 md:h-28 md:w-28">
          <ProductImage
            key={activeVariantId}
            productId={product.id}
            src={activeVariantImage}
            className="h-full w-full object-contain transition-transform hover:scale-105"
          />
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-1 flex-col justify-between">
        <div className="min-w-0">
          <h3 className="text-base font-semibold leading-tight tracking-wider text-foreground-title sm:text-base">
            {product.title}
          </h3>

          <p className="mt-1.5 text-xs font-semibold leading-relaxed tracking-wider text-foreground-muted/75 sm:text-sm">
            {product.description}
            {product.learnMoreUrl && (
              <a
                href={product.learnMoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 text-sm font-bold text-brand-900 underline transition-colors hover:no-underline"
              >
                Learn More
                <ExternalLink className="h-2.5 w-2.5 stroke-[2.5]" />
              </a>
            )}
          </p>

          {variants.length > 0 && (
            <div className="mt-4" id={`variant-container-${product.id}`}>
              <div className="flex flex-wrap gap-2">
                {variants.map((variant) => {
                  const isActive = activeVariantId === variant.id;

                  return (
                    <button
                      key={variant.id}
                      onClick={() => setActiveVariantId(variant.id)}
                      type="button"
                      className={`flex cursor-pointer items-center gap-1.5 rounded-xs border px-3 py-1.5 text-xs font-bold transition-all duration-200 text-foreground-title  ${isActive
                        ? 'border-brand-500 bg-brand-500/4 shadow-xs ring-1 ring-brand-700/15'
                        : 'border-line bg-white'
                        }`}
                    >
                      {variant.image && (
                        <OptionSwatchImage image={variant.image} label={variant.name} className='h-5 w-5' />
                      )}
                      <span>{variant.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4 pt-4">
          {isPlan ? (
            <button
              onClick={togglePlan}
              type="button"
              className={`cursor-pointer rounded-xl border-2 px-5 py-2 text-xs font-bold transition-all sm:text-sm ${
                hasSelection
                  ? 'border-brand-700 bg-brand-700 text-white'
                  : 'border-surface-card bg-surface-card text-foreground hover:bg-surface-page active:scale-95'
              }`}
            >
              {hasSelection ? 'Selected' : 'Select'}
            </button>
          ) : (
            <div className="flex flex-shrink-0 items-center rounded-xl p-1">
              <button
                onClick={() => updateQuantity(product.id, activeVariantId, -1)}
                disabled={currentQuantity <= minQty}
                type="button"
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-all surface-card border-2 border-surface-card ${currentQuantity <= minQty
                  ? 'bg-white cursor-not-allowed'
                  : 'bg-surface-card hover:bg-surface-page active:scale-95'
                  }`}
              >
                <Minus className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
              <span className="w-8 text-center text-xs font-bold text-foreground sm:text-sm">
                {currentQuantity}
              </span>
              <button
                onClick={() => updateQuantity(product.id, activeVariantId, 1)}
                disabled={isPlusDisabled}
                type="button"
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg transition-all surface-card border-2 border-surface-card ${isPlusDisabled
                  ? 'bg-white cursor-not-allowed'
                  : 'bg-surface-card hover:bg-surface-page active:scale-95'
                  }`}
              >
                <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
              </button>
            </div>
          )}

          <div className="flex flex-shrink-0 flex-col items-end justify-center leading-none">
            {getDisplayComparePrice(product) !== undefined && (
              <span className="whitespace-nowrap text-sm tracking-wider text-danger-500 line-through sm:text-base">
                {formatProductPrice(product, getDisplayComparePrice(product)!)}
              </span>
            )}
            <span className="whitespace-nowrap text-sm leading-tight text-foreground-muted sm:text-base">
              {formatProductPrice(product, getDisplayPrice(product))}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
