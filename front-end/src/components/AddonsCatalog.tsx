import { CartItem } from '../types';
import { RECOMMENDED_ITEMS } from '../data';
import { Plus, Sparkles } from 'lucide-react';

interface AddonsCatalogProps {
  onAddProduct: (item: CartItem) => void;
  currentItems: CartItem[];
}

export default function AddonsCatalog({ onAddProduct, currentItems }: AddonsCatalogProps) {
  return (
    <div className="bg-brand-lowest border border-outline-variant-nomad/40 p-6 rounded-2xl shadow-lg mt-8 space-y-4">
      <div className="flex items-center gap-2 text-primary font-bold">
        <Sparkles className="w-4.5 h-4.5 text-secondary animate-pulse" />
        <h4 className="font-serif text-lg text-on-brand pb-0.5">
          Рекомендуем добавить к заказу
        </h4>
      </div>
      <p className="text-xs text-on-brand-variant leading-relaxed">
        Эксклюзивные ремесленные шедевры от местных мастеров, гармонично дополняющие Вашу коллекцию. Добавьте в один клик!
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {RECOMMENDED_ITEMS.map((item) => {
          const isAlreadyInCart = currentItems.some(i => i.id === item.id);
          return (
            <div
              key={item.id}
              className="border border-brand-low hover:border-outline-variant-nomad/70 rounded-xl p-3 bg-brand-surface flex flex-col justify-between transition-all hover:shadow-md"
            >
              <div className="space-y-2">
                <div className="w-full h-28 rounded-lg overflow-hidden border border-brand-low/50 bg-white">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover duration-500 hover:scale-105"
                  />
                </div>
                <div>
                  <h5 className="font-bold text-xs text-on-brand line-clamp-1">{item.title}</h5>
                  <p className="text-[10px] text-on-brand-variant line-clamp-2 mt-0.5 leading-snug">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 mt-2 border-t border-brand-low/70">
                <span className="font-bold text-xs text-primary">{item.price} сом</span>
                <button
                  onClick={() => onAddProduct({ ...item, quantity: 1 })}
                  disabled={isAlreadyInCart}
                  className={`p-1.5 rounded-lg border flex items-center gap-1 transition-all ${
                    isAlreadyInCart 
                      ? 'bg-green-700/10 border-green-700 text-green-700 text-[10px] font-bold px-2.5' 
                      : 'border-primary text-primary hover:bg-primary hover:text-white'
                  }`}
                  title={isAlreadyInCart ? 'Добавлено' : 'Добавить к заказу'}
                >
                  {isAlreadyInCart ? (
                    'В заказе'
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-bold">Добавить</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
