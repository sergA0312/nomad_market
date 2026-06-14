import { useState } from 'react';
import { ArrowLeft, Minus, Plus, ShoppingCart, Check, Star, Shield, HelpCircle, PackageOpen } from 'lucide-react';
import { Product, CartItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
interface CategoryProps {
  product: Product;
  onBackToCatalog: () => void;
  onAddToCart: (item: CartItem) => void;
  cartItems: CartItem[];
}

export default function Category({ product, onBackToCatalog, onAddToCart, cartItems }: CategoryProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleQtyChange = (delta: number) => {
    setQuantity(prev => {
      const next = prev + delta;
      return next > 0 ? next : 1;
    });
  };

  const handleAddToCart = () => {
    const newItem: CartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      quantity: quantity,
      imageUrl: product.imageUrl,
      description: product.description
    };
    onAddToCart(newItem);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const alreadyInCart = cartItems.find(item => item.id === product.id);

  return (
    <div className="max-w-4xl mx-auto space-y-10 py-4 animate-in fade-in duration-300">

      {/* Navigate back to catalog */}
      <button
        onClick={onBackToCatalog}
        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary hover:text-[#54020a] group transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
        Назад к каталогу
      </button>

      {/* Main detail columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-stretch">

        {/* Left: Product visual representation */}
        <div className="space-y-4">
          <div className="relative rounded-2xl overflow-hidden aspect-square bg-brand-lowest shadow border border-outline-variant-nomad/30 group">
            <img
              src={product.imageUrl}
              alt={product.title}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {product.rating && (
              <div className="absolute top-4 left-4 bg-secondary font-mono text-[10px] text-white font-extrabold px-3 py-1.5 rounded-full select-none flex items-center gap-1">
                <Star className="w-3 h-3 fill-white text-white" /> {product.rating} / 5.0 Экспертная оценка
              </div>
            )}
          </div>

          <div className="p-4 bg-brand-lowest/40 border border-brand-low/55 rounded-xl flex items-center justify-between">
            <span className="text-[10px] font-bold text-on-brand-variant font-mono uppercase tracking-widest block">Категория</span>
            <span className="text-xs font-bold text-primary uppercase tracking-wider opacity-90">{product.category}</span>
          </div>
        </div>

        {/* Right: Product details and actions */}
        <div className="flex flex-col justify-between space-y-8">

          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-extrabold text-primary tracking-tight md:text-4xl">
              {product.title}
            </h2>

            <div className="text-brand-on-low font-sans font-display text-2xl font-black text-secondary flex items-baseline gap-2">
              {product.price.toLocaleString()} сом
              <span className="text-xs text-on-brand-variant/50 font-mono font-medium tracking-normal">включая НДС (12%)</span>
            </div>

            <div className="md:h-0.5 bg-outline-variant-nomad/30 w-full" />

            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-secondary">
                О ремесле / описание
              </span>
              <p className="text-xs text-on-brand-variant leading-relaxed">
                {product.fullDescription || product.description}
              </p>
            </div>

            {product.materials && (
              <div className="space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-secondary">
                  Материалы и происхождение
                </span>
                <p className="text-xs text-on-brand-variant leading-relaxed font-mono">
                  {product.materials}
                </p>
              </div>
            )}
          </div>

          <div className="space-y-6 pt-6 border-t border-outline-variant-nomad/30">
            {/* Quantity selector */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold text-on-brand-variant">Количество:</span>

              <div className="flex items-center border border-outline-nomad rounded-xl overflow-hidden bg-brand-lowest">
                <button
                  onClick={() => handleQtyChange(-1)}
                  className="p-2.5 px-3 hover:bg-brand-low cursor-pointer transition-colors text-on-brand-variant"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-5 font-mono text-xs font-extrabold text-primary selection:bg-transparent">
                  {quantity}
                </span>
                <button
                  onClick={() => handleQtyChange(1)}
                  className="p-2.5 px-3 hover:bg-brand-low cursor-pointer transition-colors text-on-brand-variant"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              {alreadyInCart && (
                <span className="text-[10px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md">
                  В корзине: {alreadyInCart.quantity} шт.
                </span>
              )}
            </div>

            {/* Click actionable buttons */}
            <div className="flex gap-4">
              <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`flex-grow cursor-pointer text-xs font-bold uppercase tracking-wider py-4 px-6 rounded-2xl shadow transition-all duration-300 flex items-center justify-center gap-2 ${
                  isAdded 
                    ? 'bg-emerald-800 text-white shadow-emerald-800/10' 
                    : 'bg-[#690008] text-white hover:bg-[#54020a] active:scale-[0.98]'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-4 h-4 text-[#fed488]" /> Добавлено! Поздравляем
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-4 h-4" /> Добавить в корзину
                  </>
                )}
              </button>
            </div>

            {/* Authenticity card guarantee */}
            <div className="flex items-start gap-3 p-4 bg-secondary/5 border border-secondary/20 rounded-xl">
              <Shield className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="font-serif font-bold text-xs text-secondary">Гарантия подлинности</h5>
                <p className="text-[10px] text-on-brand-variant leading-relaxed">
                  Каждое наше изделие поставляется со специальной биркой и паспортом ремесленника. Твердые гарантии подлинности, соответствующие регламентам кочевого наследия.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
