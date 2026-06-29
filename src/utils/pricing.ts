import type { Product, Promotion } from '../types/product';

export function getDisplayPrice(product: Product): number {
  return product.pricing.unitPrice;
}

export function getDisplayComparePrice(product: Product): number | undefined {
  return product.pricing.compareAtPrice;
}

export function getCartUnitPrice(product: Product): number {
  return product.pricing.cartUnitPrice ?? product.pricing.unitPrice;
}

export function getCartComparePrice(product: Product): number {
  return (
    product.pricing.cartCompareAtPrice ??
    product.pricing.compareAtPrice ??
    getCartUnitPrice(product)
  );
}

function isSubscriptionProduct(product: Product): boolean {
  return product.pricing.billingPeriod === 'month';
}

export function isFreeProduct(product: Product): boolean {
  return product.pricing.displayAs === 'free' || getCartUnitPrice(product) === 0;
}

export function getShippingPromotion(promotions: Promotion[]) {
  return promotions.find((promotion) => promotion.type === 'shipping');
}

export function formatPrice(price: number): string {
  return price.toFixed(2);
}

export function formatProductPrice(product: Product, price: number): string {
  return `$${formatPrice(price)}${isSubscriptionProduct(product) ? '/mo' : ''}`;
}
