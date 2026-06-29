import { ChevronDown, ChevronUp, type LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AccordionStepProps {
  stepNumber: number;
  title: string;
  icon: LucideIcon;
  isOpen: boolean;
  disabled?: boolean;
  onToggle: () => void;
  selectedCount: number;
  nextButtonLabel?: string;
  onNextClick?: () => void;
  children: React.ReactNode;
}

export default function AccordionStep({
  stepNumber,
  title,
  icon: Icon,
  isOpen,
  disabled = false,
  onToggle,
  selectedCount,
  nextButtonLabel,
  onNextClick,
  children
}: AccordionStepProps) {
  return (
    <div
      id={`accordion-step-${stepNumber}`}
      className={`rounded-xl mb-4 overflow-hidden shadow-xs transition-all duration-300 ${disabled
        ? 'border-line-subtle opacity-60'
        : isOpen
          ? 'border-line bg-surface-elevated'
          : 'border border-line bg-transparent hover:border-foreground-subtle'
        }`}
    >
      <button
        onClick={disabled ? undefined : onToggle}
        type="button"
        disabled={disabled}
        className={`w-full text-left p-5 flex items-center justify-between gap-4 focus:outline-hidden ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
        aria-expanded={isOpen}
        aria-disabled={disabled}
      >
        <div className="flex items-start gap-3">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
              ? 'bg-brand-700 text-white'
              : 'bg-surface-elevated text-foreground-muted'
              }`}
          >
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs text-foreground-step tracking-widest block mb-0.5">
              STEP {stepNumber} OF 4
            </span>
            <h3 className="font-normal text-foreground text-base sm:text-xl">
              {title}
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {selectedCount > 0 && (
            <span className="text-sm text-brand-700 whitespace-nowrap">
              {selectedCount} selected
            </span>
          )}
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-brand-700" />
          ) : (
            <ChevronDown className="w-5 h-5 text-foreground-subtle" />
          )}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-5 pb-6 pt-1 border-t border-line-subtle">
              {children}

              {nextButtonLabel && onNextClick && (
                <div className="mt-6 pt-4 border-t border-line-subtle flex justify-end">
                  <button
                    onClick={onNextClick}
                    type="button"
                    disabled={selectedCount === 0}
                    className={`flex items-center justify-center bg-transparent gap-1.5 px-6 py-3 rounded-3xl font-semibold text-lg text-brand-700 border border-brand-700 transition-all ${selectedCount === 0
                      ? 'text-white/70 cursor-not-allowed'
                      : ' hover:-translate-y-0.5 active:translate-y-0 cursor-pointer'
                      }`}
                  >
                    <span>{nextButtonLabel}</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
