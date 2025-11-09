
import React, { useState, useMemo } from 'react';
import { CartItem, ShippingInfo, CheckoutStep } from './types';
import { INITIAL_CART_ITEMS, SHIPPING_COST } from './constants';
import Stepper from './components/Stepper';
import CartStep from './components/CartStep';
import ShippingStep from './components/ShippingStep';
import PaymentStep from './components/PaymentStep';
import ConfirmationStep from './components/ConfirmationStep';
import OrderSummary from './components/OrderSummary';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>(CheckoutStep.CART);
  const [cartItems, setCartItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    fullName: '',
    email: '',
    address: '',
    complement: '',
    city: '',
    state: '',
    zip: '',
  });

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      setCartItems(cartItems.filter(item => item.product.id !== productId));
    } else {
      setCartItems(
        cartItems.map(item =>
          item.product.id === productId ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const subtotal = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }, [cartItems]);

  const total = useMemo(() => subtotal + SHIPPING_COST, [subtotal]);

  const goToNextStep = () => {
    if (currentStep === CheckoutStep.CART) setCurrentStep(CheckoutStep.SHIPPING);
    else if (currentStep === CheckoutStep.SHIPPING) setCurrentStep(CheckoutStep.PAYMENT);
    else if (currentStep === CheckoutStep.PAYMENT) setCurrentStep(CheckoutStep.CONFIRMATION);
  };

  const goToPrevStep = () => {
    if (currentStep === CheckoutStep.SHIPPING) setCurrentStep(CheckoutStep.CART);
    else if (currentStep === CheckoutStep.PAYMENT) setCurrentStep(CheckoutStep.SHIPPING);
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case CheckoutStep.CART:
        return (
          <CartStep
            cartItems={cartItems}
            onUpdateQuantity={updateQuantity}
            onNext={goToNextStep}
          />
        );
      case CheckoutStep.SHIPPING:
        return (
          <ShippingStep
            shippingInfo={shippingInfo}
            onShippingInfoChange={setShippingInfo}
            onNext={goToNextStep}
            onBack={goToPrevStep}
          />
        );
      case CheckoutStep.PAYMENT:
        return (
            <PaymentStep
                shippingInfo={shippingInfo}
                onNext={goToNextStep}
                onBack={goToPrevStep}
            />
        );
      case CheckoutStep.CONFIRMATION:
        return <ConfirmationStep />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            Checkout Seguro
          </h1>
          <div className="flex items-center space-x-2">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-green-600">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z" />
            </svg>
            <span className="text-sm font-medium text-gray-600">Pagamento seguro</span>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentStep !== CheckoutStep.CONFIRMATION && (
          <div className="mb-8 md:mb-12">
            <Stepper currentStep={currentStep} />
          </div>
        )}

        <div className={`grid grid-cols-1 ${currentStep !== CheckoutStep.CONFIRMATION ? 'lg:grid-cols-12 lg:gap-16' : ''}`}>
          <div className="lg:col-span-7">
            {renderCurrentStep()}
          </div>
          {currentStep !== CheckoutStep.CONFIRMATION && (
            <div className="lg:col-span-5 mt-10 lg:mt-0">
              <OrderSummary
                cartItems={cartItems}
                subtotal={subtotal}
                shippingCost={SHIPPING_COST}
                total={total}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
