import type { CartState, Product, Selection, Variant } from '../types/product';

function getVariantKey(options: Record<string, string>): string {
  return options.color ?? 'default';
}

function optionsFromVariantKey(variantId: string): Record<string, string> {
  return variantId === 'default' ? {} : { color: variantId };
}

export function selectionsToCart(selections: Selection[]): CartState {
  const cart: CartState = {};

  for (const selection of selections) {
    if (selection.qty <= 0) continue;

    const variantId = getVariantKey(selection.options);
    const productCart = { ...(cart[selection.productId] ?? {}) };
    productCart[variantId] = (productCart[variantId] ?? 0) + selection.qty;
    cart[selection.productId] = productCart;
  }

  return cart;
}

export function cartToSelections(cart: CartState): Selection[] {
  const selections: Selection[] = [];

  for (const [productId, variants] of Object.entries(cart)) {
    for (const [variantId, qty] of Object.entries(variants)) {
      if (qty <= 0) continue;

      selections.push({
        lineId: `${productId}-${variantId}`,
        productId,
        qty,
        options: optionsFromVariantKey(variantId),
      });
    }
  }

  return selections;
}

function getColorOption(product: Product) {
  return product.options.find((option) => option.id === 'color');
}

export function getProductVariants(product: Product): Variant[] {
  const colorOption = getColorOption(product);
  if (!colorOption) return [];

  return colorOption.values.map((value) => ({
    id: value.id,
    name: value.label,
    image: value.image,
  }));
}

export function getVariantImage(product: Product, variantId: string): string | undefined {
  const colorOption = getColorOption(product);
  const value = colorOption?.values.find((option) => option.id === variantId);
  return value?.image;
}

export function getProductCategory(
  product: Product,
  steps: { id: string; category: string }[],
) {
  return steps.find((step) => step.id === product.stepId)?.category;
}

export function isPlanProduct(product: Product): boolean {
  return product.stepId === 'plan';
}
