import { motion, AnimatePresence } from 'framer-motion';
import { Address, ShippingMethod, CartItem } from '../types';
import { BadgeCheck, Calendar, MapPin, Truck, ArrowLeft, RefreshCw, ShoppingBag, Landmark } from 'lucide-react';

interface SuccessStepProps {
  orderId: string;
  items: CartItem[];
  address: {
    fullName: string;
    addressLine: string;
    city: string;
    postalCode: string;
    country: string;
  };
  shippingMethod: ShippingMethod;
  paymentType: string;
  totalPrice: number;
  onReset: () => void;
}

export default function SuccessStep({
  orderId,
  items,
  address,
  shippingMethod,
  paymentType,
  totalPrice,
  onReset
}: SuccessStepProps) {

  // Current date formatting to show shipping intervals
  const getDeliveryDateString = () => {
    const today = new Date();
    const minDays = shippingMethod.id === 'nomad_express' ? 1 : 5;
    const maxDays = shippingMethod.id === 'nomad_express' ? 2 : 7;

    const minDate = new Date(today);
    minDate.setDate(today.getDate() + minDays);
    const maxDate = new Date(today);
    maxDate.setDate(today.getDate() + maxDays);

    const monthNames = [
      'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
      'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
    ];

    return `${minDate.getDate()} - ${maxDate.getDate()} ${monthNames[maxDate.getMonth()]} ${maxDate.getFullYear()} г.`;
  };

  const getPaymentName = () => {
    switch (paymentType) {
      case 'card': return 'Банковская карта (Visa/MC)';
      case 'coins': return 'Баланс Nomad Coins';
      case 'wallet': return 'Мобильный кошелек';
      default: return 'Электронный платеж';
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">

      {/* Decorative Traditional Oimo pattern at the top of Ticket */}
      <div className="text-center space-y-3 pt-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="w-16 h-16 rounded-full bg-green-700/10 text-green-700 flex items-center justify-center mx-auto"
        >
          <BadgeCheck className="w-10 h-10" />
        </motion.div>

        {/* Traditional Kyrgyz blessing wish */}
        <h2 className="font-serif text-2xl md:text-3xl text-primary font-extrabold tracking-tight">
          Жолуңуз ачык болсун! 🏔️
        </h2>
        <p className="text-xs text-on-brand-variant uppercase tracking-widest font-bold">
          Заказ успешно подтвержден и отправлен в работу!
        </p>
      </div>

      {/* Ticket Container */}
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-brand-lowest border-2 border-outline-variant-nomad rounded-2xl shadow-2xl relative overflow-hidden"
      >
        {/* Cutout punch holes in ticket design (top & bottom/middle) */}
        <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-brand-bg border-r-2 border-outline-variant-nomad -translate-y-1/2 pointer-events-none" />
        <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-brand-bg border-l-2 border-outline-variant-nomad -translate-y-1/2 pointer-events-none" />

        {/* Top half: Core Order Info */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-brand-low pb-4">
            <div>
              <span className="text-[10px] text-on-brand-variant font-bold uppercase tracking-wider">Номер накладной</span>
              <p className="font-mono text-base font-extrabold text-primary tracking-widest mt-0.5">{orderId}</p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-on-brand-variant font-bold uppercase tracking-wider">Итого оплачено</span>
              <p className="text-lg font-bold text-on-brand mt-0.5">{totalPrice.toLocaleString()} сом</p>
            </div>
          </div>

          {/* Delivery & details grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="space-y-3">
              <div>
                <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider text-primary">Адрес получателя</p>
                <p className="font-bold text-on-brand mt-1">{address.fullName}</p>
                <p className="text-on-brand-variant mt-0.5">{address.addressLine}, {address.city}</p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider text-primary">Способ получения</p>
                <p className="font-semibold text-on-brand mt-1 flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-secondary" /> {shippingMethod.name}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider text-primary">Планируемая дата доставки</p>
                <p className="font-bold text-green-700 mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {getDeliveryDateString()}
                </p>
              </div>
              <div>
                <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider text-primary">Метод транзакции</p>
                <p className="font-semibold text-on-brand mt-1">{getPaymentName()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Separator dotted divider */}
        <div className="border-t-2 border-dashed border-outline-variant-nomad/70 relative z-10" />

        {/* Bottom half: Ordered pieces & Interactive maps mockup */}
        <div className="p-6 md:p-8 space-y-6 bg-brand-low/30">
          <div>
            <h4 className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider pb-2 border-b border-brand-low">
              Материалы заказа ({items.length})
            </h4>
            <div className="divide-y divide-brand-low max-h-40 overflow-y-auto scrollbar-thin mt-2 pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between items-center py-2.5 text-xs">
                  <span className="text-on-brand font-medium line-clamp-1">{item.title} <span className="text-on-brand-variant/70 font-normal">x{item.quantity}</span></span>
                  <span className="font-mono text-on-brand-variant shrink-0">{Math.round(item.price * item.quantity).toLocaleString()} сом</span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Path / Route tracing graphic */}
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-on-brand-variant uppercase tracking-wider">Маршрут прохождения шелкового пути</p>
            <div className="p-4 rounded-xl border border-outline-variant-nomad/40 bg-brand-lowest flex flex-col items-stretch relative overflow-hidden">
              <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider z-10">
                <span className="text-primary">Мастерская ремесленника (Нарын/Кочкор)</span>
                <span className="text-secondary">{address.city} (Курьер)</span>
              </div>

              {/* Route line simulation using CSS */}
              <div className="h-6 flex items-center relative my-3 z-10">
                <div className="absolute left-0 w-3 h-3 rounded-full bg-primary" />
                <div className="h-0.5 bg-gradient-to-r from-primary via-secondary to-green-700 flex-grow mx-1 border-t border-dashed border-primary" />
                <div className="w-3 h-3 rounded-full bg-green-700 animate-ping absolute right-0" />
                <div className="w-3 h-3 rounded-full bg-green-700 absolute right-0" />
              </div>

              <div className="text-[11px] text-on-brand-variant leading-relaxed z-10">
                Ваш шелковый платок и расписная пиала бережно упаковываются в традиционные крафтовые футляры. Через несколько часов посылка начнет свое движение в пункт доставки.
              </div>
            </div>
          </div>
        </div>

      </motion.div>

      {/* Button resetting */}
      <div className="text-center pt-2">
        <button
          onClick={onReset}
          className="bg-brand-surface border-2 border-primary text-primary hover:bg-primary hover:text-white active:scale-95 transition-all px-10 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md flex items-center gap-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" />Оформить новый заказ
        </button>
      </div>

    </div>
  );
}
