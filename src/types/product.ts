export type Category = 'Cameras' | 'Plan' | 'Sensors' | 'Accessories';

export interface StepConfig {
  id: string;
  number: number;
  title: string;
  icon: string;
  category: Category;
  minSelections?: number;
}

export interface ProductBadge {
  type: string;
  value?: number;
  label: string;
}

export interface ProductOptionValue {
  id: string;
  label: string;
  image?: string;
}
export interface ProductOption {
  id: string;
  type: string;
  label?: string;
  required?: boolean;
  values: ProductOptionValue[];
}

export interface ProductConstraints {
  minQty: number;
  maxQty: number;
  required?: boolean;
}

export interface ProductPricing {
  unitPrice: number;
  compareAtPrice?: number;
  cartUnitPrice?: number;
  cartCompareAtPrice?: number;
  billingPeriod?: 'month' | null;
  displayAs?: 'free';
}

export interface Product {
  id: string;
  stepId: string;
  title: string;
  description: string;
  image?: string;
  learnMoreUrl?: string;
  badge?: ProductBadge;
  pricing: ProductPricing;
  options: ProductOption[];
  constraints: ProductConstraints;
}

export interface ShippingPromotion {
  id: string;
  type: 'shipping';
  label: string;
  price: number;
  compareAtPrice?: number;
}

export type Promotion = ShippingPromotion;

export interface Selection {
  lineId?: string;
  productId: string;
  qty: number;
  options: Record<string, string>;
}

export interface ConfigDefaults {
  activeStep: number;
  selections: Selection[];
}

export interface Config {
  steps: StepConfig[];
  products: Product[];
  promotions: Promotion[];
  defaults: ConfigDefaults;
}

export interface PersistedSession {
  selections: Selection[];
}

export interface Variant {
  id: string;
  name: string;
  image?: string;
}

export interface ProductQuantities {
  [variantId: string]: number;
}

export interface CartState {
  [productId: string]: ProductQuantities;
}
