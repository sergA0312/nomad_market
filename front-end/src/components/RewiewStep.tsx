import { motion, AnimatePresence } from 'framer-motion';
import { Address, ShippingMethod, PaymentMethod, CheckoutState } from '../types';
import { ShieldCheck, Calendar, ArrowLeft, Check, ClipboardList, Info } from 'lucide-react';

interface ReviewStepProps {
  state: CheckoutState;
  savedAddresses: Address[];
  shippingMethods: ShippingMethod[];
  paymentMethods: PaymentMethod[];
  onPrev: () => void;
  onSubmit: () => void;
  totalPrice: number;
}

export default function ReviewStep({
  state,
  savedAddresses,
  shippingMethods,
  paymentMethods,
  onPrev,
  onSubmit,
  totalPrice
}: ReviewStepProps) {

  // Retrieve matching names
  const addressObj = state.useFormAddress
    ? {
        fullName: state.newAddressForm.fullName,
        addressLine: state.newAddressForm.addressLine,
        city: state.newAddressForm.city,
        postalCode: state.newAddressForm.postalCode,
        country: 'Кыргызстан'
      }
    : savedAddresses.find(a => a.id === state.selectedAddressId) || savedAddresses[0];

  const shippingObj = shippingMethods.find(s => s.id === state.selectedShippingId) || shippingMethods[0];
  const paymentObj = paymentMethods.find(p => p.id === state.selectedPaymentId) || paymentMethods[0];

  // Helper to format payment display string
  const getMaskedPayment = () => {
    if (state.selectedPaymentId === 'card') {
      const num = state.cardInfo.number;
      const lastFour = num ? num.substring(num.length - 4) : '••••';
      return `Карта (Visa/MC) •••• ${lastFour}`;
    } else if (state.selectedPaymentId === 'coins') {
      return `Nomad Coins аккаунт: @${state.coinsInfo.username || 'user'}`;
    } else if (state.selectedPaymentId === 'wallet') {
      const ph = state.walletInfo.phoneNumber || '000000';
      const maskedPhone = ph.length >= 4 ? `+996 ••• ••${ph.substring(ph.length - 4)}` : '+996';
      return `${state.walletInfo.provider === 'elsom' ? 'Элсом' : 'О!Деньги'} (${maskedPhone})`;
    }
    return paymentObj.name;
  };

  return (
    <div className="space-y-8">

      {/* Header Back Button & Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onPrev}
          className="p-2 -ml-2 text-on-brand-variant hover:text-primary transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Назад
        </button>
        <h2 className="font-serif text-xl md:text-2xl text-primary font-bold">
          Проверка заказа
        </h2>
        <div className="oymo-divider flex-grow"></div>
      </div>

      <p className="text-xs text-on-brand-variant leading-relaxed">
        Пожалуйста, тщательно проверьте введенные данные перед завершением оформления. Вы можете вернуться на любой предыдущий шаг для исправления.
      </p>

      {/* Structured summary block sheets */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Shipping details check sheet */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 bg-brand-lowest border border-outline-variant-nomad/40 rounded-xl space-y-4"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-brand-low text-primary">
            <ClipboardList className="w-4.5 h-4.5" />
            <h4 className="font-bold text-xs uppercase tracking-wider">Адрес доставки</h4>
          </div>
          <div className="space-y-1 text-xs">
            <p className="font-bold text-on-brand text-sm">{addressObj.fullName}</p>
            <p className="text-on-brand-variant font-medium">{addressObj.addressLine}</p>
            <p className="text-on-brand-variant">{addressObj.city}, {addressObj.postalCode}</p>
            <p className="text-on-brand-variant font-semibold">{addressObj.country}</p>
          </div>
        </motion.div>

        {/* Delivery & Payment combined sheet */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-6 bg-brand-lowest border border-outline-variant-nomad/40 rounded-xl space-y-4"
        >
          <div className="flex items-center gap-2 pb-2 border-b border-brand-low text-primary">
            <ShieldCheck className="w-4.5 h-4.5" />
            <h4 className="font-bold text-xs uppercase tracking-wider">Способ и Оплата</h4>
          </div>
          <div className="space-y-3.5 text-xs">
            <div>
              <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider">Служба доставки</p>
              <p className="font-bold text-on-brand mt-0.5">{shippingObj.name}</p>
              <p className="text-on-brand-variant mt-0.5 text-[11px] leading-relaxed">
                {state.selectedShippingId === 'nomad_express' ? 'Экспресс курьером (1-2 дня)' : 'Стандартный Шёлковый путь (5-7 дней)'}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider">Метод платежа</p>
              <p className="font-bold text-secondary mt-0.5">{getMaskedPayment()}</p>
            </div>
          </div>
        </motion.div>

      </div>

      {/* Extras & Notes Review */}
      {state.orderNotes && (
        <div className="p-5 bg-brand-low/40 rounded-lg border border-outline-variant-nomad/40 text-xs text-on-brand">
          <p className="font-bold text-[10px] text-primary uppercase tracking-wider mb-1 flex items-center gap-1">
            <Info className="w-3.5 h-3.5" /> Примечание к заказу
          </p>
          <p className="italic leading-relaxed">"{state.orderNotes}"</p>
        </div>
      )}

      {/* Consent & Security warning */}
      <div className="flex items-start gap-4 p-4 bg-secondary-container/10 border border-secondary/20 rounded-xl">
        <input
          type="checkbox"
          id="termsAgree"
          defaultChecked
          className="mt-1 w-4 h-4 text-primary focus:ring-primary border-outline-variant-nomad"
        />
        <label htmlFor="termsAgree" className="text-xs text-on-brand-variant leading-relaxed cursor-pointer select-none">
          Я согласен с тем, что заказ будет подтвержден в соответствии с публичной офертой и правилами возврата <strong className="text-primary hover:underline">NomadMarket</strong>. Вся переданная платежная информация надежно защищена SSL шифрованием и 3D Secure протоколами.
        </label>
      </div>

      {/* Dynamic CTA trigger button */}
      <div className="flex gap-4 items-center flex-wrap pt-4">
        <button
          onClick={onPrev}
          className="bg-brand-surface border border-outline-nomad text-on-brand hover:bg-brand-low active:scale-[0.98] transition-all px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider"
        >
          Назад к оплате
        </button>

        <button
          onClick={onSubmit}
          disabled={state.isProcessing}
          className="bg-primary text-white hover:opacity-95 active:scale-[0.98] transition-all px-12 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg flex items-center gap-2"
        >
          {state.isProcessing ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full block"
              />
              Обработка заказа...
            </>
          ) : (
            `Оформить заказ на ${totalPrice.toLocaleString()} сом`
          )}
        </button>
      </div>

    </div>
  );
}
