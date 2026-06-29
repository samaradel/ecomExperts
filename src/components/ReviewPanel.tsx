import type { Category, Product } from '../types/product';
import planShieldIcon from '../assets/Layer_1.svg';
import satisfactionBadge from '../assets/satisfaction-badge.png';
import ProductImage from './ProductImage';
import { Minus, Plus, Truck } from 'lucide-react';
import { useConfigStore } from '../store/configStore';
import { getProductCategory, getVariantImage, isPlanProduct } from '../utils/cartHelpers';
import {
  formatPrice,
  formatProductPrice,
  getCartComparePrice,
  getCartUnitPrice,
  getShippingPromotion,
  isFreeProduct,
} from '../utils/pricing';

interface ReviewPanelProps {
  onCheckout: () => void;
  onSaveSystem: () => void;
}

type ReviewItem = {
  product: Product;
  variantId: string;
  variantName?: string;
  quantity: number;
};

const CATEGORY_ORDER: Category[] = ['Cameras', 'Sensors', 'Accessories', 'Plan'];

export default function ReviewPanel({ onCheckout, onSaveSystem }: ReviewPanelProps) {
  const { cart, products, steps, promotions, updateQuantity } = useConfigStore();

  const categories: Record<Category, ReviewItem[]> = {
    Cameras: [],
    Sensors: [],
    Accessories: [],
    Plan: [],
  };

  products.forEach((product) => {
    const productQuantities = cart[product.id] ?? {};
    const productCategory = getProductCategory(product, steps) as Category | undefined;
    if (!productCategory) return;

    Object.entries(productQuantities).forEach(([variantId, qty]) => {
      if (qty <= 0) return;

      const colorOption = product.options.find((option) => option.id === 'color');
      const variant = colorOption?.values.find((value) => value.id === variantId);

      categories[productCategory].push({
        product,
        variantId,
        variantName: variant?.label,
        quantity: qty,
      });
    });
  });

  let activeTotal = 0;
  let compareTotal = 0;

  products.forEach((product) => {
    const productQuantities = cart[product.id] ?? {};
    Object.values(productQuantities).forEach((qty) => {
      activeTotal += getCartUnitPrice(product) * qty;
      compareTotal += getCartComparePrice(product) * qty;
    });
  });

  const shippingPromotion = getShippingPromotion(promotions);
  const totalSavings = compareTotal - activeTotal;
  const hasItems = Object.values(categories).some((items) => items.length > 0);
  const populatedCategories = CATEGORY_ORDER.filter((name) => categories[name].length > 0);

  return (
    <div className="lg:col-span-1">
      <div className="sticky top-6">
        <div
          id="review-panel-container"
          className="rounded-2xl bg-surface-elevated p-6 lg:sticky lg:top-6">
          <div className="flex flex-col gap-5">
            <div className="border-b border-line pb-4">
              <span className="mb-1 block text-xs font-medium uppercase tracking-[0.18em] text-foreground-step">
                Review
              </span>
              <h2 className="text-xl font-bold tracking-wide text-foreground-title">
                Your security system
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-foreground-secondary">
                Review your personalized protection system designed to keep what matters most safe.
              </p>
            </div>

            {!hasItems ? (
              <div className="py-8 text-center text-foreground-subtle" id="cart-empty-state">
                <p className="text-sm font-semibold">No items in your build.</p>
                <p className="mt-1 text-xs">Please add cameras or sensors above.</p>
              </div>
            ) : (
              <div className="space-y-4" id="cart-items-grouped">
                {populatedCategories.map((categoryName, categoryIndex) => {
                  const items = categories[categoryName];

                  return (
                    <div key={categoryName}>
                      {categoryIndex > 0 && <div className="mb-4 border-t border-line" />}
                      <div className="space-y-3">
                        <h4 className="text-[11px] font-medium uppercase tracking-[0.18em] text-foreground-subtle">
                          {categoryName}
                        </h4>
                        <div className="space-y-3">
                          {items.map(({ product, variantId, quantity }) => {
                            const itemActivePrice = getCartUnitPrice(product) * quantity;
                            const itemComparePrice = getCartComparePrice(product) * quantity;
                            const isPlan = isPlanProduct(product);
                            const minQty = product.constraints.minQty;
                            const maxQty = product.constraints.maxQty;

                            return (
                              <div
                                key={`${product.id}-${variantId}`}
                                className="flex items-center justify-between gap-3"
                                id={`review-item-${product.id}-${variantId}`}
                              >
                                <div className="flex min-w-0 items-center gap-2.5">
                                  {isPlan ? (
                                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md p-1">
                                      <img src={planShieldIcon} alt="" className="h-full w-full object-contain" />
                                    </div>
                                  ) : (
                                    <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-md border border-line/60 bg-white p-0.5">
                                      <ProductImage
                                        productId={product.id}
                                        src={getVariantImage(product, variantId)}
                                        className="h-full w-full object-contain"
                                      />
                                    </div>
                                  )}
                                  <div className="min-w-0">
                                    {isPlan ? (
                                      <h5 className="truncate text-sm font-bold leading-tight tracking-tighttext-foreground sm:text-base">
                                        Cam <span className="text-brand-700">{product.title.slice(4)}</span>
                                      </h5>) : (
                                      <h5 className="truncate text-xs font-semibold leading-tight text-foreground sm:text-sm">
                                        {product.title}
                                      </h5>
                                    )}
                                  </div>
                                </div>

                                <div className="flex flex-shrink-0 items-center gap-2.5">
                                  {!isPlan && (
                                    <div className="flex items-center gap-0.5 rounded-md bg-transparent px-0.5 py-0.5">
                                      <button
                                        onClick={() => {
                                          if (quantity > minQty) {
                                            updateQuantity(product.id, variantId, -1);
                                          }
                                        }}
                                        disabled={quantity <= minQty}
                                        type="button"
                                        aria-label="Decrease quantity"
                                        className={`flex h-5 w-5 items-center justify-center rounded-sm border border-line transition-colors ${quantity <= minQty
                                          ? 'cursor-not-allowed opacity-40'
                                          : 'cursor-pointer text-foreground-muted bg-white hover:bg-surface-page'
                                          }`}
                                      >
                                        <Minus className="h-2 w-2 stroke-[2.5]" />
                                      </button>
                                      <span className="w-4 text-center text-[11px] font-bold text-foreground">{quantity}</span>
                                      <button
                                        onClick={() => {
                                          if (quantity < maxQty) {
                                            updateQuantity(product.id, variantId, 1);
                                          }
                                        }}
                                        disabled={quantity >= maxQty}
                                        type="button"
                                        aria-label="Increase quantity"
                                        className={`flex h-5 w-5 items-center justify-center rounded-sm border border-line transition-colors ${quantity >= maxQty
                                          ? 'cursor-not-allowed opacity-40'
                                          : 'cursor-pointer text-foreground-muted bg-white hover:bg-surface-page'
                                          }`}
                                      >
                                        <Plus className="h-2 w-2 stroke-[2.5]" />
                                      </button>
                                    </div>
                                  )}

                                  <div className="min-w-[58px] flex-shrink-0 text-right">
                                    {itemComparePrice > itemActivePrice && (
                                      <span className="mb-0.5 block whitespace-nowrap text-xs leading-none text-foreground-secondary line-through">
                                        {formatProductPrice(product, itemComparePrice)}
                                      </span>
                                    )}
                                    <span className="block whitespace-nowrap text-sm font-bold leading-none text-brand-700">
                                      {isFreeProduct(product) ? 'FREE' : formatProductPrice(product, itemActivePrice)}
                                    </span>
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {shippingPromotion && (
              <>
                <div className="border-t border-line" />
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <Truck className="h-4 w-4 text-success-600" />
                    <span>{shippingPromotion.label}</span>
                  </div>
                  <div className="min-w-[58px] flex-shrink-0 text-right">
                    {(shippingPromotion.compareAtPrice !== undefined) && (
                      <span className="mb-0.5 block whitespace-nowrap text-xs leading-none text-foreground-secondary line-through">
                        ${formatPrice(shippingPromotion.compareAtPrice)}
                      </span>
                    )}
                    <span className="block whitespace-nowrap text-sm font-bold leading-none text-brand-700">
                      FREE
                    </span>
                  </div>
                </div>
              </>
            )}

            <div className="space-y-2 border-t border-line pt-4">
              <div className="flex items-center justify-between gap-3">
                <img
                  id="satisfaction-seal-badge"
                  src={satisfactionBadge}
                  alt="100% Wyze satisfaction guarantee. Try worry-free for 30 days."
                  className="h-16 w-16 flex-shrink-0 object-contain"
                />
                <div className="flex flex-col items-end gap-1.5">
                  <div className="rounded-md bg-brand-700 px-2.5 py-1 text-xs font-medium tracking-tight text-white sm:text-sm">
                    as low as $19.19/mo
                  </div>
                  <div className="text-right">
                    {totalSavings > 0 && (
                      <span className="mr-1.5 text-lg font-medium text-foreground-secondary line-through">
                        ${formatPrice(compareTotal)}
                      </span>
                    )}
                    <span className="text-2xl font-bold tracking-tight text-brand-700">
                      ${formatPrice(activeTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {totalSavings > 0 && (
                <p className="text-center text-xs font-semibold text-brand-500">
                  Congrats! You&apos;re saving ${formatPrice(totalSavings)} on your security bundle!
                </p>
              )}

              <div className="space-y-2">
                <button
                  onClick={onCheckout}
                  type="button"
                  disabled={!hasItems}
                  className="flex w-full cursor-pointer items-center justify-center rounded-xl bg-brand-400 px-4 py-3 text-lg font-extrabold tracking-tight text-white shadow-cta transition-all active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-foreground-subtle sm:text-base"
                >
                  Checkout
                </button>

                <div className="text-center">
                  <button
                    onClick={onSaveSystem}
                    type="button"
                    className="cursor-pointer border-0 bg-transparent p-1 text-sm italic text-foreground-step underline transition hover:text-foreground-secondary"
                  >
                    Save my system for later
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
