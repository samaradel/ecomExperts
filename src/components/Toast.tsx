import { Check, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, type Dispatch, type SetStateAction } from "react";

interface ToastProps {
  toastMessage: string | null;
  setToastMessage: Dispatch<SetStateAction<string | null>>
}

export default function Toast({ toastMessage, setToastMessage }: ToastProps) {
  
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage, setToastMessage]);

  return (
    <AnimatePresence>
      {
        toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4"
          >
            <div className="bg-foreground text-white rounded-xl p-4 shadow-xl border border-foreground flex items-start gap-3">
              <div className="bg-brand-700/10 text-brand-500 p-1.5 rounded-lg shrink-0">
                <Check className="w-5 h-5 text-success-500" />
              </div>
              <p className="text-xs sm:text-sm font-medium text-line-subtle mt-0.5 leading-relaxed grow">
                {toastMessage}
              </p>
              <button
                onClick={() => setToastMessage(null)}
                className="text-foreground-subtle hover:text-white p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )
      }
    </AnimatePresence >
  )
}