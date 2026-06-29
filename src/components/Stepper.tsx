import { useEffect } from 'react';
import { getSelectedCountInStep, isStepEnabled } from '../utils/cartCalculations';
import ProductCard from './ProductCard';
import AccordionPanel from './AccordionPanel';
import { type Dispatch, type SetStateAction } from 'react';
import { useConfigStore } from '../store/configStore';
import { getStepIcon } from '../utils/stepIcons';

interface StepperProps {
  activeStep: number;
  setActiveStep: Dispatch<SetStateAction<number>>;
}

export default function Stepper({ activeStep, setActiveStep }: StepperProps) {
  const { cart, steps, products, loadConfig } = useConfigStore();

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  return (
    <div className="lg:col-span-2 space-y-4">
      {steps.map((step) => {
        const isOpen = activeStep === step.number;
        const stepEnabled = isStepEnabled(step.number, products, steps, cart);
        const stepProducts = products.filter((product) => product.stepId === step.id);
        const selectedCount = getSelectedCountInStep(step.number, products, steps, cart);
        const disabled = !stepEnabled && selectedCount === 0;

        const nextStep = steps.find((item) => item.number === step.number + 1);
        const nextButtonLabel = nextStep ? `Next: ${nextStep.title}` : undefined;

        return (
          <AccordionPanel
            key={step.id}
            stepNumber={step.number}
            title={step.title}
            icon={getStepIcon(step.icon)}
            isOpen={isOpen}
            disabled={disabled}
            onToggle={() => {
              if (disabled) return;
              setActiveStep(isOpen ? 0 : step.number);
            }}
            selectedCount={selectedCount}
            nextButtonLabel={nextButtonLabel}
            onNextClick={nextStep ? () => setActiveStep(nextStep.number) : undefined}
          >
            <div className="grid grid-cols-1 items-stretch gap-4 md:grid-cols-2">
              {stepProducts.map((prod, index) => {
                const isLastOdd = stepProducts.length % 2 !== 0 && index === stepProducts.length - 1;
                return (
                  <div
                    key={prod.id}
                    className={`h-full ${isLastOdd ? 'md:col-span-2 md:max-w-[calc(50%-0.5rem)] md:justify-self-center' : ''}`}
                  >
                    <ProductCard product={prod} />
                  </div>
                );
              })}
            </div>
          </AccordionPanel>
        );
      })}
    </div>
  );
}
