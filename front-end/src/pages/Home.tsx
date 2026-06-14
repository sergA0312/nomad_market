import { useState } from 'react';
import { Search, ChevronRight, Star, Heart, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { Product } from '../types'; // Импортируем наш основной тип
import { motion } from 'framer-motion';

// Компонент теперь принимает данные из App.tsx
interface HomeProps {
  products: Product[];
  isLoading: boolean;
  onSelectProduct: (product: Product) => void;
  onNavigateToCart: () => void;
  favoritesCount: number;
}

export default function Home({ products, isLoading, onSelectProduct }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все');

  const categories = ['Все', 'Одежда', 'Украшения', 'Аксессуары', 'Интерьер'];

  const filteredProducts = products.filter(product => {
    // Адаптируем под имена полей из Django
    const name = product.name_ru || '';
    const desc = product.description_ru || '';
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          desc.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Все'; // Упрощенная фильтрация для демо
    return matchesSearch && matchesCategory;
  });

  const scrollIntoProducts = () => {
    document.getElementById('catalog-grid-anchor')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="space-y-12 pb-16 animate-in fade-in duration-500 text-left">

      {/* Hero-баннер (оставляем как есть, он красивый) */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#690008] via-[#54020a] to-[#250103] text-white shadow-2xl border border-secondary/20">
         <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='40' viewBox='0 0 80 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 0c-5 0-10 5-10 10s5 10 10 10 10-5 10-10-5-10-10-10zm0 25c-5 0-10 5-10 10s5 10 10 10 10-5 10-10-5-10-10-10zm0-10c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0 20c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z' fill='%23fed488' fill-opacity='1'/%3E%3C/svg%3E")` }}></div>
         <div className="relative z-10 px-6 md:px-16 py-12 md:py-20 flex flex-col items-center md:items-start max-w-4xl text-center md:text-left space-y-6">
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight select-none">
              Сокровища Великого<br/>Шелкового Пути
            </h1>
            <p className="text-sm md:text-base text-brand-low opacity-90 max-w-xl leading-relaxed">
              Оригинальные калпаки, шырдаки, изысканная керамика и уникальное серебро, созданное по секретам древних мастеров.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md pt-2">
              <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#fed488]/70" />
                <input
                  type="text"
                  placeholder="Поиск сокровищ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-black/30 text-white placeholder-brand-low/55 text-sm border border-secondary/35 pl-11 pr-4 py-3.5 rounded-xl outline-none focus:bg-black/55 focus:border-secondary transition-all"
                />
              </div>
              <button
                onClick={scrollIntoProducts}
                className="bg-[#775a19] text-white hover:bg-[#8d6a1d] active:scale-[0.98] transition-all px-6 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
              >
                Исследовать каталог <ArrowRight className="w-4 h-4 text-[#fed488]" />
              </button>
            </div>
         </div>
      </div>

      {/* Сетка товаров */}
      <div id="catalog-grid-anchor" className="space-y-6 pt-4">
        <div className="flex items-center justify-between gap-4 border-b border-outline-variant-nomad/30 pb-4 flex-wrap">
          <h3 className="font-serif text-xl md:text-2xl text-primary font-bold">Рекомендуемые товары</h3>
        </div>

        {/* СОСТОЯНИЕ ЗАГРУЗКИ (SKELETON) */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 border border-gray-200 rounded-2xl p-4 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        )}

        {/* ОТОБРАЖЕНИЕ РЕАЛЬНЫХ ТОВАРОВ */}
        {!isLoading && filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-brand-lowest rounded-2xl">
            <p className="font-medium">Ничего не найдено</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                whileHover={{ y: -4 }}
                className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-4 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="relative w-full h-48 bg-gray-100 rounded-xl overflow-hidden">
                    {/* Адаптируем под имена полей из Django */}
                    <img
                      src={product.img_url}
                      alt={product.name_ru}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <h4 className="font-serif font-bold text-base text-primary line-clamp-1 mt-4 group-hover:text-secondary">
                    {product.name_ru}
                  </h4>
                  <p className="text-xs text-on-brand-variant line-clamp-2 mt-1">
                    {product.description_ru}
                  </p>
                </div>
                <div className="flex justify-between items-center pt-4 mt-4 border-t border-brand-low/60">
                  <span className="font-sans font-extrabold text-sm text-primary">
                    {product.price_kgs?.toLocaleString()} KGS
                  </span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-primary transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}