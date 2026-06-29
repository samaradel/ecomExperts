import { useEffect, useState } from 'react';
import Header from './components/Header';
import ReviewPanel from './components/ReviewPanel';
import Toast from './components/Toast';
import CheckoutModal from './components/CheckoutModal';
import Stepper from './components/Stepper';
import { useConfigStore } from './store/configStore';

export default function App() {
  const { config, loadConfig, saveSession, clearCart } = useConfigStore();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showCheckoutModal, setShowCheckoutModal] = useState<boolean>(false);
  const [activeStep, setActiveStep] = useState<number>(1);

  const handleCloseCheckout = (resetBuild: boolean) => {
    setShowCheckoutModal(false);

    if (resetBuild) {
      clearCart();
      setActiveStep(1);
    }
  };

  const handleSaveSystem = () => {
    saveSession();
    setToastMessage(
      '✨ Configuration Saved! Your security system setup has been saved to local memory. It will automatically load when you return.',
    );
  };

  const handleCheckout = () => {
    setShowCheckoutModal(true);
  };

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  if (!config) {
    return (
      <div className="min-h-screen bg-surface-page/50 flex items-center justify-center text-foreground-muted">
        Loading configuration...
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-surface-page/50 text-foreground selection:bg-brand-100 selection:text-brand-900 pb-20 font-sans"
      id="applet-viewport"
    >
      <Toast toastMessage={toastMessage} setToastMessage={setToastMessage} />

      <div className="max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <Header />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-6">
          <Stepper activeStep={activeStep} setActiveStep={setActiveStep} />
          <ReviewPanel onCheckout={handleCheckout} onSaveSystem={handleSaveSystem} />
        </div>
      </div>

      <CheckoutModal
        showCheckoutModal={showCheckoutModal}
        handleCloseCheckout={handleCloseCheckout}
      />
    </div>
  );
}
