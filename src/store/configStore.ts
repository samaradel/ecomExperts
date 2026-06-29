import { create } from 'zustand';
import type {
  CartState,
  Config,
  PersistedSession,
  Product,
  Promotion,
  StepConfig,
} from '../types/product';
import { cartToSelections, selectionsToCart } from '../utils/cartHelpers';

const STORAGE_KEY = 'wyze_security_system_config';
const PLAN_PRODUCT_IDS = ['cam-plus', 'cam-unlimited', 'cam-unlimited-pro'];

function clearOtherPlans(cart: CartState, selectedProductId: string): CartState {
  const updated = { ...cart };

  for (const planId of PLAN_PRODUCT_IDS) {
    if (planId !== selectedProductId) {
      delete updated[planId];
    }
  }

  return updated;
}

function loadInitialCart(config: Config): CartState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as PersistedSession;
      if (parsed?.selections) {
        return selectionsToCart(parsed.selections);
      }
    }
  } catch (error) {
    console.error('Failed to load cart', error);
  }
  return selectionsToCart(config.defaults.selections);
}

function buildPersistedSession(cart: CartState): PersistedSession {
  return { selections: cartToSelections(cart) };
}

function persistCart(cart: CartState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(buildPersistedSession(cart)));
}

interface ConfigStore {
  config: Config | null;
  steps: StepConfig[];
  products: Product[];
  promotions: Promotion[];
  cart: CartState;
  loadConfig: () => Promise<void>;
  updateQuantity: (productId: string, variantId: string, delta: number) => void;
  setQuantity: (productId: string, variantId: string, quantity: number) => void;
  clearCart: () => void;
  saveSession: () => void;
}

export const useConfigStore = create<ConfigStore>((set, get) => ({
  config: null,
  steps: [],
  products: [],
  promotions: [],
  cart: {},

  loadConfig: async () => {
    const data = await import('../data/config.json');
    const config = data.default as Config;

    set({
      config,
      steps: config.steps,
      products: config.products,
      promotions: config.promotions,
      cart: loadInitialCart(config),
    });
  },

  updateQuantity: (productId, variantId, delta) => {
    const { config, cart } = get();
    if (!config) return;

    const productCart = { ...(cart[productId] ?? {}) };
    const currentQty = productCart[variantId] ?? 0;
    const isPlan = PLAN_PRODUCT_IDS.includes(productId);

    if (isPlan) {
      productCart[variantId] = delta > 0 ? 1 : 0;
    } else {
      productCart[variantId] = Math.max(0, currentQty + delta);
    }

    let updatedCart = {
      ...cart,
      [productId]: productCart,
    };

    if (
      PLAN_PRODUCT_IDS.includes(productId) &&
      delta > 0 &&
      productCart[variantId] > 0
    ) {
      updatedCart = clearOtherPlans(updatedCart, productId);
      updatedCart[productId] = productCart;
    }

    persistCart(updatedCart);
    set({ cart: updatedCart });
  },

  setQuantity: (productId, variantId, quantity) => {
    const { config, cart } = get();
    if (!config) return;

    const productCart = { ...(cart[productId] ?? {}) };
    productCart[variantId] = PLAN_PRODUCT_IDS.includes(productId)
      ? quantity > 0
        ? 1
        : 0
      : Math.max(0, quantity);

    let updatedCart = {
      ...cart,
      [productId]: productCart,
    };

    if (PLAN_PRODUCT_IDS.includes(productId) && productCart[variantId] > 0) {
      updatedCart = clearOtherPlans(updatedCart, productId);
      updatedCart[productId] = productCart;
    }

    persistCart(updatedCart);
    set({ cart: updatedCart });
  },

  clearCart: () => {
    const { config } = get();
    if (!config) return;

    const updatedCart = selectionsToCart([]);
    localStorage.removeItem(STORAGE_KEY);
    set({ cart: updatedCart });
  },

  saveSession: () => {
    const { config, cart } = get();
    if (!config) return;

    persistCart(cart);
  },
}));
