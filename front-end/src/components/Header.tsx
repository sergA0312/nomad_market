import { useState } from 'react';
import { Heart, ShoppingCart, User, Menu, X } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onHomeClick: () => void;
  onCartClick: () => void;
  onProfileClick: () => void;
  favoritesCount?: number;
  activeView: 'home' | 'cart' | 'profile' | 'checkout' | 'detail';
}

export default function Header({
  cartCount,
  onHomeClick,
  onCartClick,
  onProfileClick,
  favoritesCount = 1,
  activeView
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-brand-surface sticky top-0 z-50 border-b border-outline-variant-nomad/40 backdrop-blur-md bg-opacity-90 shadow-sm">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-4">
        <div className="flex justify-between items-center w-full">

          {/* Brand Logo */}
          <button
            onClick={onHomeClick}
            className="flex items-center gap-2 group cursor-pointer border-none bg-transparent"
          >
            <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold shadow-inner font-serif">
              N
            </span>
            <span className="font-serif text-2xl md:text-3xl font-bold text-primary tracking-tight transition-all duration-300 group-hover:opacity-95">
              NomadMarket
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8 items-center">
            {['Flash Deals', 'New Arrivals', 'Best Sellers', 'Bulk Orders'].map((item) => (
              <span
                key={item}
                onClick={onHomeClick}
                className="text-on-brand-variant font-medium text-sm hover:text-secondary cursor-pointer transition-all duration-200 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all duration-300 group-hover:w-full"></span>
              </span>
            ))}
          </nav>

          {/* Icons Action Bar */}
          <div className="flex gap-4 md:gap-6 items-center">
            {/* Wishlist Icon */}
            <button
              onClick={onProfileClick}
              className="relative p-1.5 text-primary hover:text-secondary transition-all rounded-full hover:bg-brand-low/50 active:scale-95 cursor-pointer"
            >
              <Heart className="w-6 h-6" />
              {favoritesCount > 0 && (
                <span className="absolute top-0 right-0 bg-secondary text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-brand-surface">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Shopping Cart Icon with dynamic badge */}
            <button
              onClick={onCartClick}
              className={`relative p-1.5 transition-all rounded-full hover:bg-brand-low/50 active:scale-95 cursor-pointer ${
                activeView === 'cart' ? 'text-secondary bg-brand-low/85' : 'text-primary'
              }`}
            >
              <ShoppingCart className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-secondary text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-brand-surface animate-scale-up">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Profile Icon */}
            <button
              onClick={onProfileClick}
              className={`p-1.5 transition-all rounded-full hover:bg-brand-low/50 active:scale-95 cursor-pointer ${
                activeView === 'profile' ? 'text-secondary bg-brand-low/85' : 'text-primary'
              }`}
            >
              <User className="w-6 h-6" />
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-1.5 text-primary transition-all rounded-full cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu expanded */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-outline-variant-nomad/30 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-300">
            {['Flash Deals', 'New Arrivals', 'Best Sellers', 'Bulk Orders'].map((item) => (
              <span
                key={item}
                className="text-on-brand-variant font-medium text-base py-1.5 hover:text-secondary cursor-pointer transition-colors"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onHomeClick();
                }}
              >
                {item}
              </span>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

