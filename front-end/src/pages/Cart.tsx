import { ArrowLeft, Trash2, Plus, Minus, ShoppingBag, Gift, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
interface CartProps {
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onBackToCatalog: () => void;
  onStartCheckout: () => void;
}

export default function Cart({ items, onUpdateQuantity, onRemoveItem, onBackToCatalog, onStartCheckout }: CartProps) {

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.12); // NDS 12% in KG
  const shipping = items.length > 0 ? 0 : 0; // standard Silk Road is free
  const total = subtotal + tax + shipping;

  return (
    <div className="space-y-10 py-4 animate-in fade-in duration-300">

      {/* Header breadcrumb row */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-[#54020a] group transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          Вернуться в каталог
        </button>

        <span className="text-xs text-on-brand-variant font-mono uppercase tracking-widest font-bold">
          Ваша тележка • {items.reduce((sum, item) => sum + item.quantity, 0)} товаров
        </span>
      </div>

      <h2 className="font-serif text-3xl font-extrabold text-primary select-none border-b border-outline-variant-nomad/30 pb-4">
        Ваша Корзина
      </h2>

      {items.length === 0 ? (
        /* EMPTY CART STATE */
        <div className="text-center py-24 bg-brand-lowest border border-dashed border-outline-variant-nomad rounded-3xl p-8 space-y-6 max-w-xl mx-auto">
          <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto shadow-inner animate-bounce">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <div className="space-y-2">
            <h4 className="font-serif font-bold text-lg text-primary">Ваша корзина пуста</h4>
            <p className="text-xs text-on-brand-variant leading-relaxed max-w-sm mx-auto">
              Разнообразные сокровища кыргызской традиции и великой культуры Тянь-Шаня ждут вас в нашем каталоге.
            </p>
          </div>
          <button
            onClick={onBackToCatalog}
            className="bg-primary hover:bg-[#54020a] cursor-pointer text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 rounded-xl shadow-md transition-all active:scale-95"
          >
            Начать покупки
          </button>
        </div>
      ) : (
        /* CART FLOW WITH SIDEBAR GRID */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left table of cart items */}
          <div className="lg:col-span-8 space-y-4">
            <AnimatePresence initial={false}>
              {items.map((item) => {
                const itemTotal = item.price * item.quantity;
                return (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="bg-brand-lowest border border-outline-variant-nomad/30 p-4 md:p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm group hover:border-outline-variant-nomad transition-colors"
                  >
                    <div className="flex items-center gap-4 w-full sm:w-auto">
                      <div className="w-20 h-20 bg-brand-low/50 border border-brand-low rounded-xl overflow-hidden shrink-0">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-base text-primary line-clamp-1">
                          {item.title}
                        </h4>
                        <p className="text-xs text-on-brand-variant line-clamp-2 leading-relaxed">
                          {item.description || "Аутентичный сувенир"}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto mt-4 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-t-0 border-outline-variant-nomad/30">

                      {/* Plus Minus quantity controls */}
                      <div className="flex items-center border border-outline-nomad rounded-xl overflow-hidden bg-brand-lowest">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-2 hover:bg-brand-low transition-colors text-on-brand-variant cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-3.5 font-mono text-xs font-bold text-primary">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-2 hover:bg-brand-low transition-colors text-on-brand-variant cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Item price computation */}
                      <div className="text-right whitespace-nowrap min-w-[90px]">
                        <span className="text-[10px] text-on-brand-variant font-bold uppercase tracking-wider block">Стоимость</span>
                        <span className="font-sans font-extrabold text-sm text-primary">
                          {itemTotal.toLocaleString()} сом
                        </span>
                      </div>

                      {/* Trash action */}
                      <button
                        onClick={() => onRemoveItem(item.id)}
                        className="text-on-brand-variant hover:text-red-600 transition-colors cursor-pointer p-2 rounded-xl hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Custom Loyalty prompt */}
            <div className="bg-[#775a19]/5 border border-[#775a19]/15 rounded-2xl p-5 flex gap-4 duration-300">
              <span className="w-10 h-10 rounded-full bg-[#fed488]/30 text-[#775a19] flex items-center justify-center font-bold text-base shrink-0 select-none">
                C
              </span>
              <div className="space-y-1">
                <h5 className="font-serif font-bold text-sm text-secondary">Кэшбэк Nomad Coins</h5>
                <p className="text-[11px] text-on-brand-variant leading-relaxed">
                  За эту корзину вам будет начислено кумулятивным бонусом <strong>{Math.round(subtotal * 0.05)} Nomad Coins</strong>! Используйте их для получения скидок на следующую покупку.
                </p>
              </div>
            </div>
          </div>

          {/* Right Summary column */}
          <aside className="lg:col-span-4 bg-brand-lowest p-6 rounded-2xl border border-outline-variant-nomad/30 shadow-sm space-y-6">
            <h3 className="font-serif font-bold text-lg text-primary tracking-tight">
              Итог заказа
            </h3>

            <div className="space-y-3.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-brand-variant font-medium">Товары</span>
                <span className="font-mono font-bold text-primary">{subtotal.toLocaleString()} KGS</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-brand-variant font-medium">Доставка</span>
                <span className="font-mono text-emerald-800 font-bold uppercase bg-emerald-50 px-2 py-0.5 rounded text-[10px] tracking-wider">Бесплатно</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-on-brand-variant font-medium">Налоги (НДС 12%)</span>
                <span className="font-mono font-bold text-primary">{tax.toLocaleString()} KGS</span>
              </div>

              <div className="h-px bg-outline-variant-nomad/40 my-2" />

              <div className="flex justify-between items-baseline pt-2">
                <span className="text-sm font-serif font-semibold text-primary">К оплате</span>
                <span className="font-sans font-black text-xl text-secondary">
                  {total.toLocaleString()} сом
                </span>
              </div>
            </div>

            <button
              onClick={onStartCheckout}
              className="w-full bg-[#690008] text-white hover:bg-[#54020a] active:scale-[0.98] cursor-pointer py-4 rounded-2xl font-bold text-xs uppercase tracking-wider shadow transition-all flex items-center justify-center gap-2"
            >
              Оформить заказ <ArrowRight className="w-4 h-4 text-[#fed488]" />
            </button>

            <span className="text-[10px] text-on-brand-variant/50 block text-center uppercase font-mono font-bold tracking-widest leading-relaxed">
              Нажимая на кнопку, вы соглашаетесь с условиями доставки и правилами нашего базара
            </span>
          </aside>

        </div>
      )}

    </div>
  );
}
