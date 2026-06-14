import { Search, Heart, ShoppingCart, User, Globe, Share2, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Header = ({ onNavigate, cartCount }: { onNavigate: (page: string) => void, cartCount: number }) => (
  <header className="w-full sticky top-0 z-50 bg-surface border-b border-outline-variant shadow-sm px-margin-mobile md:px-margin-desktop py-4 backdrop-blur-md bg-opacity-95 text-left">
    <div className="max-w-container-max mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between gap-6">
        <h1
          className="font-serif text-headline-md font-bold text-primary cursor-pointer active:scale-95 transition-transform"
          onClick={() => onNavigate('home')}
        >
          NomadMarket
        </h1>

        <div className="flex-1 hidden md:flex relative max-w-xl mx-auto">
          <input
            className="w-full bg-surface-container-low border-none focus:ring-2 focus:ring-primary rounded-lg py-2.5 px-10 font-sans text-on-surface-variant outline-none"
            placeholder="Search the Silk Road..."
            type="text"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
        </div>

        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer active:scale-95">
            <Heart className="w-6 h-6" />
          </button>

          <div className="relative">
            <button
              className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer active:scale-95"
              onClick={() => onNavigate('cart')}
            >
              <ShoppingCart className="w-6 h-6" />
            </button>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-on-primary text-[10px] w-4 h-4 flex items-center justify-center rounded-full font-bold">
                {cartCount}
              </span>
            )}
          </div>

          {/* ИСПРАВЛЕННАЯ КНОПКА ПРОФИЛЯ */}
          <button
            className="text-on-surface-variant hover:text-primary transition-colors cursor-pointer active:scale-95"
            onClick={() => onNavigate('profile')} // ТЕПЕРЬ ОНА РАБОТАЕТ
          >
            <User className="w-6 h-6" />
          </button>
        </div>
      </div>

      <nav className="flex items-center gap-8 overflow-x-auto no-scrollbar whitespace-nowrap">
        {['Flash Deals', 'New Arrivals', 'Best Sellers', 'Bulk Orders'].map((item) => (
          <button
            key={item}
            className={`font-sans font-medium text-sm transition-colors duration-200 ${item === 'Flash Deals' ? 'text-primary border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-secondary'}`}
            onClick={() => item === 'New Arrivals' ? onNavigate('category') : null}
          >
            {item}
          </button>
        ))}
      </nav>
    </div>
  </header>
);

export const Footer = () => (
  <footer className="w-full py-12 bg-surface-container-low border-t border-outline-variant/10 mt-auto text-left">
    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="col-span-1 md:col-span-1">
        <h2 className="font-serif text-headline-md text-on-surface mb-4">NomadMarket</h2>
        <p className="font-sans text-body-sm text-on-surface-variant mb-6">
          Bridging ancient silk-road heritage with hyper-efficiency. Global logistics with a local spirit.
        </p>
        <div className="flex gap-4">
          <Globe className="text-on-surface-variant cursor-pointer hover:text-primary w-5 h-5" />
          <Share2 className="text-on-surface-variant cursor-pointer hover:text-primary w-5 h-5" />
          <ShieldCheck className="text-on-surface-variant cursor-pointer hover:text-primary w-5 h-5" />
        </div>
      </div>

      <div>
        <h3 className="font-sans font-bold text-on-surface mb-4 uppercase tracking-wider text-xs">Marketplace</h3>
        <ul className="flex flex-col gap-2">
          {['About Us', 'Merchant Portal', 'Shipping Policy', 'Return Policy'].map((link) => (
            <li key={link}>
              <a href="#" className="font-sans text-sm text-on-surface-variant hover:text-primary hover:underline decoration-secondary transition-all">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-sans font-bold text-on-surface mb-4 uppercase tracking-wider text-xs">Support</h3>
        <ul className="flex flex-col gap-2">
          {['Contact Support', 'Help Center', 'Terms of Service'].map((link) => (
            <li key={link}>
              <a href="#" className="font-sans text-sm text-on-surface-variant hover:text-primary hover:underline decoration-secondary transition-all">
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="font-sans font-bold text-on-surface mb-4 uppercase tracking-wider text-xs">Newsletter</h3>
        <p className="font-sans text-sm text-on-surface-variant mb-4">Get curated deals from the modern silk road.</p>
        <div className="flex gap-2">
          <input
            className="w-full bg-surface border border-outline-variant/30 rounded-lg px-4 py-2 font-sans text-sm outline-none focus:ring-1 focus:ring-primary"
            placeholder="Your email"
            type="email"
          />
          <button className="bg-primary text-on-primary px-4 py-2 rounded-lg active:scale-95 transition-transform flex items-center justify-center">
            <Share2 className="w-4 h-4 rotate-45" />
          </button>
        </div>
      </div>
    </div>

    <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-12 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between items-center gap-4 text-on-surface-variant text-xs font-medium">
      <p>© 2024 NomadMarket. Global Efficiency, Local Spirit.</p>
      <div className="flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all cursor-pointer">
        <span>VISA</span>
        <span>MASTERCARD</span>
        <span>PAYPAL</span>
      </div>
    </div>
  </footer>
);

export const ProductCard = ({ product, onAddToCart, onClick }: { product: any, onAddToCart?: (p: any) => void, onClick?: (p: any) => void }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="bg-surface border border-outline-variant/30 rounded-xl p-4 hover:shadow-lg transition-all group cursor-pointer text-left"
    onClick={() => onClick?.(product)}
  >
    <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-surface-container">
      <img
        src={product.imgUrl || product.image}
        alt={product.nameRu || product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {product.tag && (
        <span className="absolute top-2 left-2 bg-primary text-on-primary text-[10px] font-bold px-2 py-1 rounded">
          {product.tag}
        </span>
      )}
    </div>

    <h4 className="font-sans font-semibold text-on-surface mb-1 line-clamp-1">{product.nameRu || product.name}</h4>
    <div className="flex items-center gap-2 mb-2">
      <span className="font-bold text-primary">{product.priceKgs || product.price} сом</span>
    </div>

    <button
      className="w-full bg-primary-container text-on-primary-container py-2 rounded-lg font-bold text-sm hover:bg-primary hover:text-on-primary transition-all active:scale-95"
      onClick={(e) => {
        e.stopPropagation();
        onAddToCart?.(product);
      }}
    >
      Add to Cart
    </button>
  </motion.div>
);