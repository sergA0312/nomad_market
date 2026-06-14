import { motion, AnimatePresence } from 'framer-motion';
import { Check, Lock } from 'lucide-react';
import DeliveryStep from '../components/DeliveryStep';
import PaymentStep from '../components/PaymentStep';
import ReviewStep from '../components/RewiewStep.tsx';
import OrderSummary from '../components/OrderSummary';
import { CartItem, Address, ShippingMethod, PaymentMethod, CheckoutState } from '../types';
import { SAVED_ADDRESSES, SHIPPING_METHODS, PAYMENT_METHODS } from '../data';

interface CheckoutPageProps {
  checkout: CheckoutState;
  onChangeState: (updater: Partial<CheckoutState>) => void;
  onNext: () => void;
  onPrev: () => void;
  onSubmit: () => void;
  products: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onApplyPromoCode: (code: string) => void;
  discountApplied: number;
  promoError: string;
  onAddProduct: (item: CartItem) => void;
}

export default function CheckoutPage({
  checkout,
  onChangeState,
  onNext,
  onPrev,
  onSubmit,
  products,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromoCode,
  discountApplied,
  promoError,
  onAddProduct
}: CheckoutPageProps) {

  const activeShippingObj = SHIPPING_METHODS.find(s => s.id === checkout.selectedShippingId) || SHIPPING_METHODS[0];
  const itemsSubtotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const activeShippingCost = products.length === 0 ? 0 : activeShippingObj.price;
  const activeTax = Math.round(itemsSubtotal * 0.12);
  const currentTotal = Math.max(0, itemsSubtotal + activeShippingCost + activeTax - discountApplied);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">

      {/* Stepper Wizard Indicator */}
      <div className="mb-12">
        <div className="flex items-center justify-center space-x-3 md:space-x-12">

          {/* Step 1 Label */}
          <div className="flex items-center gap-2 md:gap-3 transition-all">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
              checkout.step >= 1 
                ? 'bg-primary text-white shadow-sm' 
                : 'border border-outline-nomad text-on-brand-variant'
            }`}>
              {checkout.step > 1 ? <Check className="w-4 h-4" /> : '1'}
            </span>
            <span className={`text-xs md:text-sm font-bold tracking-wider ${checkout.step === 1 ? 'text-primary uppercase' : 'text-on-brand-variant'}`}>
              Доставка
            </span>
          </div>

          <div className={`h-0.5 w-6 md:w-20 transition-colors ${checkout.step > 1 ? 'bg-primary' : 'bg-outline-variant-nomad'}`} />

          {/* Step 2 Label */}
          <div className="flex items-center gap-2 md:gap-3 transition-all">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              checkout.step >= 2 
                ? 'bg-primary text-white shadow-sm' 
                : 'border border-outline-nomad text-on-brand-variant'
            }`}>
              {checkout.step > 2 ? <Check className="w-4 h-4" /> : '2'}
            </span>
            <span className={`text-xs md:text-sm font-bold tracking-wider ${checkout.step === 2 ? 'text-primary uppercase' : 'text-on-brand-variant'}`}>
              Оплата
            </span>
          </div>

          <div className={`h-0.5 w-6 md:w-20 transition-colors ${checkout.step > 3 ? 'bg-primary' : 'bg-outline-variant-nomad'}`} />

          {/* Step 3 Label */}
          <div className="flex items-center gap-2 md:gap-3 transition-all">
            <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
              checkout.step === 3 
                ? 'bg-primary text-white shadow-sm animate-pulse' 
                : 'border border-outline-nomad text-on-brand-variant'
            }`}>
              3
            </span>
            <span className={`text-xs md:text-sm font-bold tracking-wider ${checkout.step === 3 ? 'text-primary uppercase' : 'text-on-brand-variant'}`}>
              Проверка
            </span>
          </div>

        </div>
      </div>

      {/* Screen body columns wrapper */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

        {/* Step screen wizard container */}
        <div className="lg:col-span-8">
          <div className="bg-brand-lowest p-6 md:p-8 rounded-2xl border border-outline-variant-nomad shadow-sm">
            <AnimatePresence mode="wait">
              {checkout.step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                >
                  <DeliveryStep
                    state={checkout}
                    savedAddresses={SAVED_ADDRESSES}
                    shippingMethods={SHIPPING_METHODS}
                    paymentMethods={PAYMENT_METHODS}
                    onChangeState={onChangeState}
                    onNext={onNext}
                  />
                </motion.div>
              )}

              {checkout.step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                >
                  <PaymentStep
                    state={checkout}
                    onChangeState={onChangeState}
                    onPrev={onPrev}
                    onNext={onNext}
                    totalPrice={currentTotal}
                  />
                </motion.div>
              )}

              {checkout.step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                >
                  <ReviewStep
                    state={checkout}
                    savedAddresses={SAVED_ADDRESSES}
                    shippingMethods={SHIPPING_METHODS}
                    paymentMethods={PAYMENT_METHODS}
                    onPrev={onPrev}
                    onSubmit={onSubmit}
                    totalPrice={currentTotal}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Sidebar Summary container */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-24">
            <OrderSummary
              items={products}
              shippingMethod={activeShippingObj}
              onUpdateQuantity={onUpdateQuantity}
              onRemoveItem={onRemoveItem}
              onApplyPromoCode={onApplyPromoCode}
              discountApplied={discountApplied}
              promoError={promoError}
            />

            {/* Trust badge */}
            <div className="p-4 flex items-center justify-center gap-3 text-on-brand-variant/50 mt-6 select-none">
              <Lock className="w-5 h-5 text-outline-nomad" />
              <span className="text-[10px] font-mono tracking-widest font-extrabold uppercase">
                БЕЗОПАСНЫЙ ЗАШИФРОВАННЫЙ ПЛАТЕЖ
              </span>
            </div>
          </div>
        </aside>

      </div>

    </div>
  );
}
