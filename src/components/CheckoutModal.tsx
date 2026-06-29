import { Check, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useConfigStore } from '../store/configStore';
import { getProductVariants } from '../utils/cartHelpers';
import { formatPrice, getCartComparePrice, getCartUnitPrice, isFreeProduct } from '../utils/pricing';

interface CheckoutProps {
  showCheckoutModal: boolean;
  handleCloseCheckout: (resetBuild: boolean) => void;
}

export default function CheckoutModal({ showCheckoutModal, handleCloseCheckout }: CheckoutProps) {
  const { cart, products } = useConfigStore();

  let checkoutActiveTotal = 0;
  let checkoutCompareTotal = 0;

  products.forEach((product) => {
    const productQuantities = cart[product.id] ?? {};
    Object.values(productQuantities).forEach((qty) => {
      checkoutActiveTotal += getCartUnitPrice(product) * qty;
      checkoutCompareTotal += getCartComparePrice(product) * qty;
    });
  });

  const checkoutSavings = checkoutCompareTotal - checkoutActiveTotal;

  return (
    <AnimatePresence>
      {showCheckoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => handleCloseCheckout(false)}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-line-subtle z-10 relative overflow-hidden"
          >
            <div className="absolute top-0 inset-x-0 h-2 bg-linear-to-r from-success-500 via-brand-700 to-brand-500" />

            <button
              onClick={() => handleCloseCheckout(false)}
              className="absolute top-4 right-4 text-foreground-subtle hover:text-foreground-muted p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center pt-2">
              <div className="w-12 h-12 bg-success-50 text-success-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-success-100">
                <Check className="w-6 h-6 stroke-[3px]" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Order Simulated!</h3>
              <p className="text-sm text-foreground-muted mt-1">
                Thank you for configuring your security system assembly.
              </p>
            </div>

            <div className="mt-6 bg-white rounded-xl p-4 border border-line-subtle max-h-[220px] overflow-y-auto">
              <span className="text-[10px] font-bold text-foreground-subtle uppercase tracking-widest block mb-2">
                System Assembly Summary
              </span>
              <div className="space-y-2">
                {products.map((product) => {
                  const productQuantities = cart[product.id] ?? {};
                  const variants = getProductVariants(product);

                  return Object.entries(productQuantities).map(([variantId, qty]) => {
                    if (qty === 0) return null;

                    const variantDetails = variants.find((variant) => variant.id === variantId);
                    const lineTotal = getCartUnitPrice(product) * qty;

                    return (
                      <div
                        key={`${product.id}-${variantId}`}
                        className="flex justify-between items-center text-xs text-foreground-secondary"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-semibold text-brand-700">x{qty}</span>
                          <span className="font-medium truncate">{product.title}</span>
                          {variantDetails && (
                            <span className="text-[9px] bg-brand-50 text-brand-700 px-1 py-0.5 rounded-md">
                              {variantDetails.name}
                            </span>
                          )}
                        </div>
                        <span className="font-bold text-foreground flex-shrink-0">
                          {isFreeProduct(product) ? 'FREE' : `$${formatPrice(lineTotal)}`}
                        </span>
                      </div>
                    );
                  });
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-line-subtle flex items-center justify-between">
              <span className="text-sm font-bold text-foreground-secondary">Simulated Total Charged</span>
              <div className="text-right">
                {checkoutSavings > 0 && (
                  <span className="text-sm text-foreground-subtle line-through mr-1.5 font-semibold">
                    ${formatPrice(checkoutCompareTotal)}
                  </span>
                )}
                <span className="text-2xl font-extrabold text-brand-700">
                  ${formatPrice(checkoutActiveTotal)}
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                onClick={() => handleCloseCheckout(false)}
                type="button"
                className="py-2.5 px-4 rounded-xl border border-line hover:bg-surface-muted text-foreground-muted text-xs sm:text-sm font-bold transition-all cursor-pointer"
              >
                Keep Modifying Cart
              </button>
              <button
                onClick={() => handleCloseCheckout(true)}
                type="button"
                className="py-2.5 px-4 rounded-xl bg-brand-700 hover:bg-brand-900 text-white text-xs sm:text-sm font-bold transition-all shadow-xs cursor-pointer"
              >
                Submit & Clear Cart
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
