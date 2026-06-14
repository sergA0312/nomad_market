import { useState } from "react";
import { ArrowLeft, ShoppingCart, Check } from "lucide-react";
import type { Product, ProductVariation } from "../types";

export default function ProductDetail({ product, onNavigate, onAddToCart, lang = 'ru' }: any) {
  const isRu = lang === "ru";

  // Состояние для хранения выбранного цвета (вариации)
  const [activeVariation, setActiveVariation] = useState<ProductVariation | null>(null);

  // Если товара нет, ничего не рендерим (защита от краша)
  if (!product) return null;

  // Адаптируемся и под Django API, и под старые моки
  const displayImage = activeVariation ? activeVariation.img_url : (product.img_url || product.imageUrl);
  const displayName = isRu ? (product.name_ru || product.title) : (product.name_en || product.title);
  const displayDesc = isRu ? (product.description_ru || product.description) : (product.description_en || product.description);
  const price = product.price_kgs || product.price || 0;

  return (
    <div className="py-8 animate-fadeIn text-left max-w-5xl mx-auto">
      <button
        onClick={() => onNavigate("home")}
        className="flex items-center gap-2 text-on-brand-variant hover:text-primary mb-8 font-bold text-xs uppercase transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} /> {isRu ? "Назад в каталог" : "Back to Catalog"}
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* ФОТО ТОВАРА */}
        <div className="bg-brand-lowest rounded-3xl overflow-hidden border border-outline-variant-nomad/40 shadow-sm aspect-square relative">
          <img
            src={displayImage} // Картинка динамически меняется при клике на цвет!
            alt={displayName}
            className="w-full h-full object-cover transition-all duration-500"
          />
        </div>

        {/* ИНФОРМАЦИЯ О ТОВАРЕ */}
        <div className="flex flex-col gap-6">
          <h1 className="font-serif text-3xl md:text-4xl font-black text-on-brand leading-tight">
            {displayName}
          </h1>
          <div className="text-3xl font-mono font-black text-primary">
            {price.toLocaleString()} KGS
          </div>

          <p className="text-sm text-on-brand-variant leading-relaxed">
            {displayDesc || "Описание для этого товара скоро появится."}
          </p>

          {/* БЛОК ВЫБОРА ЦВЕТОВ (Показываем, только если из БД пришли вариации) */}
          {product.variations && product.variations.length > 0 && (
            <div className="space-y-3 pt-6 border-t border-outline-variant-nomad/30">
              <span className="text-xs font-bold text-on-brand-variant uppercase tracking-widest">
                {isRu ? "Выберите цвет:" : "Select Color:"}
                <span className="text-on-brand ml-2">
                  {activeVariation ? (isRu ? activeVariation.color_name_ru : activeVariation.color_name_en) : "Не выбран"}
                </span>
              </span>

              <div className="flex gap-3">
                {product.variations.map((variation: ProductVariation) => (
                  <button
                    key={variation.id}
                    onClick={() => setActiveVariation(variation)}
                    className={`w-10 h-10 rounded-full border-2 transition-all cursor-pointer shadow-sm relative flex items-center justify-center ${
                      activeVariation?.id === variation.id ? 'border-primary scale-110' : 'border-outline-variant-nomad/50 hover:scale-105'
                    }`}
                    style={{ backgroundColor: variation.color_hex }} // Подтягиваем HEX цвет из БД
                    title={isRu ? variation.color_name_ru : variation.color_name_en}
                  >
                    {activeVariation?.id === variation.id && (
                      <Check size={16} className="text-white mix-blend-difference" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Кнопка "В корзину" */}
          <div className="pt-6">
             <button
                onClick={() => onAddToCart(product.id, 1)}
                className="w-full py-4 bg-primary hover:bg-[#54020a] text-white font-bold text-sm uppercase tracking-widest rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 cursor-pointer"
             >
               <ShoppingCart size={20} />
               {isRu ? "Добавить в корзину" : "Add to Cart"}
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}