import { HelpCircle, Landmark, Globe, ShieldQuestion } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-low w-full py-12 border-t border-outline-variant-nomad/30 mt-auto text-on-brand">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          {/* Column 1 - Brand Info */}
          <div className="col-span-1 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-semibold shadow-inner font-serif">
                N
              </span>
              <span className="font-serif text-2xl font-bold text-primary tracking-tight">
                NomadMarket
              </span>
            </div>
            <p className="text-on-brand-variant text-sm leading-relaxed max-w-xs">
              Глобальная эффективность, местный дух. Соединяем ремесленников с миром, сохраняя наследие Великого шелкового пути.
            </p>
          </div>

          {/* Column 2 - Customers */}
          <div>
            <h4 className="font-bold text-primary mb-4 tracking-wider uppercase text-xs">
              Покупателям
            </h4>
            <ul className="space-y-2.5">
              {['About Us', 'Shipping Policy', 'Return Policy'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-on-brand-variant text-sm hover:underline hover:text-secondary decoration-secondary transition-all">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Merchants */}
          <div>
            <h4 className="font-bold text-primary mb-4 tracking-wider uppercase text-xs">
              Партнерам
            </h4>
            <ul className="space-y-2.5">
              {['Merchant Portal', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-on-brand-variant text-sm hover:underline hover:text-secondary decoration-secondary transition-all">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Support */}
          <div>
            <h4 className="font-bold text-primary mb-4 tracking-wider uppercase text-xs">
              Поддержка
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-on-brand-variant text-sm hover:underline hover:text-secondary decoration-secondary transition-all">
                  Contact Support
                </a>
              </li>
              <li className="flex items-center gap-2 text-on-brand-variant text-sm mt-2">
                <span className="p-1 rounded-full bg-secondary/15 text-secondary">
                  <Globe className="w-4 h-4" />
                </span>
                <span className="font-semibold text-primary">24/7 Помощь</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-outline-variant-nomad/25 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-on-brand-variant text-xs opacity-80">
            © 2026 NomadMarket. Global Efficiency, Local Spirit. Все права защищены.
          </p>
          <div className="flex gap-4 text-xs text-on-brand-variant">
            <span className="hover:text-secondary cursor-pointer">Бишкек, Кыргызстан</span>
            <span>•</span>
            <span className="hover:text-secondary cursor-pointer">Условия использования</span>
            <span>•</span>
            <span className="hover:text-secondary cursor-pointer">Конфиденциальность</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
