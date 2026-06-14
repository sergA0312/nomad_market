import { useState, FormEvent } from 'react';
import { CartItem, ShippingMethod } from '../types';
import { BadgeCheck, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';

interface OrderSummaryProps {
  items: CartItem[];
  shippingMethod: ShippingMethod | undefined;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onApplyPromoCode: (code: string) => void;
  discountApplied: number;
  promoError: string;
}

export default function OrderSummary({
  items,
  shippingMethod,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromoCode,
  discountApplied,
  promoError
}: OrderSummaryProps) {
  const [promoInput, setPromoInput] = useState('');

  // Calculate prices
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingCost = shippingMethod ? shippingMethod.price : 450; // default to express if missing
  const tax = Math.round(subtotal * 0.12); // NDS 12% in KG
  const total = subtotal + shippingCost + tax - discountApplied;

  const handleApplyPromo = (e: FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      onApplyPromoCode(promoInput.trim());
    }
  };

  return (
    <div className="bg-brand-lowest border border-outline-variant-nomad/40 p-6 md:p-8 rounded-2xl shadow-xl space-y-6">
      <h3 className="font-serif text-xl md:text-2xl text-on-brand mb-4 pb-2 border-b border-outline-variant-nomad/30">
        Ваш заказ
      </h3>

      {/* Cart Items List */}
      <div className="space-y-4 max-h-[320px] overflow-y-auto scrollbar-thin pr-1">
        {items.length === 0 ? (
          <div className="py-8 text-center text-on-brand-variant text-sm">
            Корзина пуста. Добавьте товары из рекомендаций ниже!
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="flex gap-4 items-start py-3 border-b border-brand-low last:border-0">
              <div className="w-16 h-16 bg-brand-low rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant-nomad/30">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-grow min-w-0">
                <h4 className="font-bold text-xs text-on-brand line-clamp-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-on-brand-variant line-clamp-1 mt-0.5">
                  {item.description || 'Ремесленное изделие ручной работы'}
                </p>
                <div className="flex justify-between items-center mt-2">
                  {/* Quantity selector */}
                  <div className="flex items-center gap-1 border border-outline-variant-nomad/50 rounded bg-brand-surface text-xs">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="p-1 hover:bg-brand-low text-primary transition-colors duration-150"
                      title="Уменьшить"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="px-1 text-on-brand font-medium">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="p-1 hover:bg-brand-low text-primary transition-colors duration-150"
                      title="Увеличить"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-xs text-primary">
                      {Math.round(item.price * item.quantity).toLocaleString()} сом
                    </span>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-on-brand-variant/60 hover:text-red-600 transition-colors"
                      title="Удалить"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Promo Code Input */}
      {items.length > 0 && (
        <form onSubmit={handleApplyPromo} className="space-y-1.5 pt-4 border-t border-outline-variant-nomad/30">
          <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
            Промокод или скидка
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Введите OIMO или SILKROAD"
              value={promoInput}
              onChange={(e) => setPromoInput(e.target.value)}
              className="flex-grow bg-brand-low text-xs border border-outline-variant-nomad rounded-lg px-3 py-2 outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all uppercase placeholder:normal-case font-mono"
            />
            <button
              type="submit"
              className="bg-primary text-white hover:opacity-90 active:scale-95 text-xs font-bold px-4 py-2 rounded-lg transition-transform"
            >
              Применить
            </button>
          </div>
          {promoError && (
            <p className="text-[11px] text-red-600 mt-1">{promoError}</p>
          )}
          {discountApplied > 0 && (
            <p className="text-[11px] text-green-700 mt-1 font-semibold flex items-center gap-1">
              ✓ Промокод успешно применен! Скидка: {discountApplied.toLocaleString()} сом
            </p>
          )}
        </form>
      )}

      {/* Bill Breakdowns */}
      <div className="space-y-3 pt-4 border-t border-outline-variant-nomad/30 text-sm">
        <div className="flex justify-between text-on-brand-variant">
          <span>Промежуточный итог</span>
          <span className="font-medium text-on-brand">{subtotal.toLocaleString()} сом</span>
        </div>
        <div className="flex justify-between text-on-brand-variant">
          <span>Доставка ({shippingMethod ? shippingMethod.name : 'Курьер'})</span>
          <span className={shippingCost === 0 ? "text-tertiary font-semibold" : "text-on-brand font-medium"}>
            {shippingCost === 0 ? 'Бесплатно' : `${shippingCost} сом`}
          </span>
        </div>
        <div className="flex justify-between text-on-brand-variant">
          <span>Налоги (НДС 12%)</span>
          <span className="font-medium text-on-brand">{tax.toLocaleString()} сом</span>
        </div>
        {discountApplied > 0 && (
          <div className="flex justify-between text-green-700 font-medium">
            <span>Промокод / Скидка</span>
            <span>-{discountApplied.toLocaleString()} сом</span>
          </div>
        )}
        <div className="flex justify-between font-serif text-xl text-on-brand pt-3 border-t border-dashed border-outline-variant-nomad/55">
          <span>Итого</span>
          <span className="font-bold text-primary">{Math.max(0, total).toLocaleString()} сом</span>
        </div>
      </div>

      {/* Guarantee Flag */}
      <div className="p-4 bg-secondary-container/10 rounded-xl border border-secondary/20 flex gap-3 duration-300 hover:shadow-inner">
        <BadgeCheck className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-xs text-secondary uppercase tracking-widest">
            Nomad Guarantee
          </p>
          <p className="text-[12px] text-on-brand-variant mt-0.5 leading-snug">
            Ваша покупка защищена. Гарантия безусловного возврата и обмена 30 дней.
          </p>
        </div>
      </div>
    </div>
  );
}
