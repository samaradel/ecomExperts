import type { CartState, Product, StepConfig } from '../types/product';

export function getSelectedCountInStep(
  stepNumber: number,
  products: Product[],
  steps: StepConfig[],
  cart?: CartState,
) {
  const step = steps.find((item) => item.number === stepNumber);
  if (!step) return 0;

  const stepProducts = products.filter((product) => product.stepId === step.id);
  let selectedDistinct = 0;

  stepProducts.forEach((product) => {
    const qtyMap = cart?.[product.id] ?? {};
    const totalQty = Object.values(qtyMap).reduce((sum, qty) => sum + qty, 0);
    if (totalQty > 0) {
      selectedDistinct++;
    }
  });

  return selectedDistinct;
}

function isStepComplete(
  stepNumber: number,
  products: Product[],
  steps: StepConfig[],
  cart?: CartState,
) {
  return getSelectedCountInStep(stepNumber, products, steps, cart) > 0;
}

export function isStepEnabled(
  stepNumber: number,
  products: Product[],
  steps: StepConfig[],
  cart?: CartState,
) {
  return (
    stepNumber === 1 ||
    isStepComplete(stepNumber - 1, products, steps, cart)
  );
}
