import { useState } from 'react';
import {
  User, Package, Heart, MapPin, CreditCard, Settings, Headphones,
  ChevronRight, Calendar, Info, MapPinIcon, Compass, Sparkles,
  HelpCircle, Scale, Coins, AlertCircle, RefreshCw, X, CheckCircle2
} from 'lucide-react';
import { TRACKING_ORDERS, CATALOG_PRODUCTS } from '../data';
import { Order, Product } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
interface ProfileProps {
  onSelectProduct: (product: Product) => void;
}

export default function Profile({ onSelectProduct }: ProfileProps) {
  const [activeTab, setActiveTab] = useState<'orders' | 'favorites' | 'addresses' | 'payments' | 'settings' | 'support'>('orders');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // Logistics Calculator state
  const [calcOpen, setCalcOpen] = useState(false);
  const [calcWeight, setCalcWeight] = useState(2.5);
  const [calcOrigin, setCalcOrigin] = useState('Нарын');
  const [calcResult, setCalcResult] = useState<number | null>(null);

  // Rewards redemption state
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [redeemedCoupon, setRedeemedCoupon] = useState<string | null>(null);

  const tabs = [
    { id: 'orders', label: 'Мои заказы', icon: Package },
    { id: 'favorites', label: 'Избранное', icon: Heart },
    { id: 'addresses', label: 'Адреса', icon: MapPin },
    { id: 'payments', label: 'Оплата', icon: CreditCard },
    { id: 'settings', label: 'Настройки', icon: Settings },
    { id: 'support', label: 'Поддержка', icon: Headphones }
  ] as const;

  const handleCalculateRate = () => {
    // Base cost calculations depending on region
    let base = 250;
    if (calcOrigin === 'Ош') base = 350;
    if (calcOrigin === 'Джалал-Абад') base = 380;
    if (calcOrigin === 'Баткен') base = 420;
    if (calcOrigin === 'Зарубежный Хаб') base = 1200;

    const rate = Math.round(base + (calcWeight * 80));
    setCalcResult(rate);
  };

  const handleRedeemRewards = () => {
    setRedeemedCoupon('OIMO');
    setTimeout(() => {
      setRedeemedCoupon('SILKROAD');
    }, 4000);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">

      {/* Profile Header banner */}
      <div className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#fed488]/20 border border-secondary text-[#775a19] flex items-center justify-center font-bold text-2xl select-none shrink-0 shadow-sm font-serif">
            A
          </div>
          <div className="space-y-1 text-center md:text-left">
            <h2 className="font-serif text-2xl font-black text-primary">Salam, Arsen!</h2>
            <div className="flex items-center gap-2 text-xs text-on-brand-variant justify-center md:justify-start">
              <span>Премиум-покупатель</span>
              <span>•</span>
              <span className="font-mono">Член союза с 2025 г.</span>
            </div>
          </div>
        </div>

        {/* Loyalty Wallet display */}
        <div className="p-4 bg-gradient-to-br from-[#775a19] to-[#54020a] rounded-2xl text-white shadow-md flex items-center justify-between gap-8 min-w-[240px] border border-secondary/20">
          <div className="space-y-1">
            <span className="text-[9px] uppercase font-bold tracking-widest text-[#fed488]/80 block font-mono">Баланс монет</span>
            <div className="flex items-baseline gap-1.5">
              <span className="text-xl font-black tracking-tight">2,450 KGS</span>
              <span className="text-[10px] font-mono font-bold text-[#fed488]">Nomad Coins</span>
            </div>
          </div>

          <button
            onClick={() => setRewardsOpen(true)}
            className="p-2.5 px-4 bg-white/10 hover:bg-[#fed488] hover:text-primary transition-all duration-300 rounded-xl text-xs font-bold uppercase tracking-wider text-[#fed488] shrink-0 cursor-pointer text-center"
          >
            Бонусы
          </button>
        </div>
      </div>

      {/* Main Grid Layout containing profile left rail tabs and right view contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left column options menu */}
        <div className="lg:col-span-3 bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-4 space-y-1 shadow-sm">
          {tabs.map((tab) => {
            const IconComp = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedOrder(null);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all duration-150 cursor-pointer ${
                  isSelected 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'text-on-brand-variant hover:bg-brand-low hover:text-primary'
                }`}
              >
                <IconComp className={`w-4 h-4 shrink-0 transition-transform ${isSelected ? 'scale-110' : ''}`} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right content display panel */}
        <div className="lg:col-span-9 space-y-8">

          {/* TAB CONTENTS: ORDERS */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold text-primary">Информация об отслеживании</h3>
                <span className="font-mono text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
                  {TRACKING_ORDERS.length} активных отправления
                </span>
              </div>

              {/* ACTIVE RUNNING SHIPPED LISTINGS */}
              <div className="grid grid-cols-1 gap-6">
                {TRACKING_ORDERS.map((order) => (
                  <div
                    key={order.id}
                    className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-6 flex flex-col md:flex-row items-center md:items-start justify-between gap-6 shadow-sm hover:border-outline-variant-nomad transition-all duration-300 group"
                  >
                    <div className="flex flex-col md:flex-row items-center gap-5 w-full md:w-auto text-center md:text-left">
                      <div className="w-16 h-16 bg-brand-low/50 border border-brand-low rounded-xl overflow-hidden shrink-0">
                        <img
                          src={order.itemImage}
                          alt={order.itemTitle}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="space-y-1.5 flex-1">
                        <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-mono text-[9px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider">
                          {order.id}
                        </div>
                        <h4 className="font-serif font-black text-lg text-primary tracking-tight">
                          {order.itemTitle}
                        </h4>

                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 justify-center md:justify-start text-xs text-on-brand-variant">
                          <span className="flex items-center gap-1.5">
                            <Compass className="w-3.5 h-3.5 text-secondary" /> {order.fromHub} ➔ {order.toHub}
                          </span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" /> Сделка от {order.date}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center justify-between md:justify-center gap-6 md:gap-3 w-full md:w-auto leading-none border-t md:border-t-0 border-outline-variant-nomad/30 pt-4 md:pt-0 shrink-0">

                      <div className="text-left md:text-right">
                        <span className="text-[9px] text-on-brand-variant/50 font-bold uppercase tracking-wider block mb-1">Статус пути</span>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${order.status === 'In Transit' ? 'bg-amber-500 animate-ping' : 'bg-secondary animate-pulse'}`} />
                          <span className={`text-xs font-mono font-black ${order.status === 'In Transit' ? 'text-amber-600' : 'text-secondary font-bold'}`}>
                            {order.statusText} {order.daysRemaining && `(${order.daysRemaining} дн)`}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={() => setSelectedOrder(order)}
                        className="bg-primary hover:bg-[#54020a] text-white font-bold text-xs uppercase tracking-wider px-4 py-2.5 rounded-xl shadow cursor-pointer transition-transform duration-150 active:scale-[0.96] shrink-0"
                      >
                        Отследить
                      </button>

                    </div>
                  </div>
                ))}
              </div>

              {/* DYNAMIC SHIELD / GLOBAL LOGISTICS CALCULATOR CARD */}
              <div className="bg-gradient-to-r from-[#690008] to-[#250103] rounded-3xl p-6 md:p-8 text-white shadow-lg space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 opacity-10 pointer-events-none scale-150 transform rotate-12 select-none font-serif text-9xl">N</div>

                <h4 className="font-serif text-xl md:text-2xl font-bold tracking-tight">Global Shipping Simplified</h4>
                <p className="text-xs text-brand-low opacity-90 max-w-xl leading-relaxed">
                  Мы координируем доставку товаров со всех уголков Кыргызской Республики. Наша интегрированная таможенно-логистическая инфраструктура гарантирует бережный транзит и прозрачность статусов отправлений.
                </p>

                <div className="flex items-center gap-4 flex-wrap pt-2">
                  <button
                    onClick={() => setCalcOpen(true)}
                    className="p-3 px-6 bg-white text-primary hover:bg-[#fed488] hover:text-primary active:scale-[0.98] transition-all rounded-xl text-xs font-bold uppercase tracking-wider shadow-md cursor-pointer"
                  >
                    Открыть калькулятор
                  </button>

                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#fed488]/80 font-extrabold flex items-center gap-1">
                    <Scale className="w-3.5 h-3.5" /> Весовой контроль: до 150 кг в Хаб
                  </span>
                </div>
              </div>

            </div>
          )}

          {/* TAB CONTENTS: FAVORITES */}
          {activeTab === 'favorites' && (
            <div className="space-y-6">
              <h3 className="font-serif text-lg font-bold text-primary">Ваши избранные товары</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {CATALOG_PRODUCTS.slice(0, 2).map((product) => (
                  <div key={product.id} className="bg-brand-lowest border border-outline-variant-nomad/30 p-4 rounded-xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-brand-low/55 overflow-hidden border border-brand-low shrink-0">
                        <img src={product.imageUrl} alt={product.title} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-sm text-primary line-clamp-1">{product.title}</h4>
                        <span className="font-mono text-[10px] text-secondary font-black">{product.price.toLocaleString()} KGS</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onSelectProduct(product)}
                      className="text-xs font-bold text-secondary hover:underline cursor-pointer"
                    >
                      Купить
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB CONTENTS: ADDRESSES & PAYMENTS & SETTINGS & SUPPORT */}
          {activeTab === 'addresses' && (
            <div className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-primary">Адреса доставки</h3>
              <div className="p-4 bg-brand-low rounded-xl flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <h4 className="font-serif font-bold text-sm text-primary">Основной адрес (По умолчанию)</h4>
                  <p className="text-xs text-on-brand-variant">Азамат Бакиров, ул. Киевская 114, кв. 14, Бишкек, 720000, Кыргызстан</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'payments' && (
            <div className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-primary">Способы оплаты</h3>
              <div className="p-4 bg-emerald-900/5 border border-emerald-900/10 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-emerald-800" />
                  <span className="text-xs font-bold text-emerald-990 uppercase tracking-wide">Visa Platinum •••• 4015</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-extrabold">Активна</span>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-6 space-y-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-primary">Настройки профиля</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 text-xs">
                  <label className="text-on-brand-variant/70 font-semibold uppercase tracking-wider block">Имя учетной записи</label>
                  <input type="text" readOnly value="Arsen" className="w-full p-3 bg-brand-low border border-outline-variant-nomad/30 rounded-xl font-bold text-primary outline-none" />
                </div>
                <div className="space-y-1 text-xs">
                  <label className="text-on-brand-variant/70 font-semibold uppercase tracking-wider block">Email</label>
                  <input type="email" readOnly value="arsen.nomad@silk.kg" className="w-full p-3 bg-brand-low border border-outline-variant-nomad/30 rounded-xl font-bold text-primary outline-none" />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div className="bg-brand-lowest border border-outline-variant-nomad/30 rounded-2xl p-6 space-y-4 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-primary">Служба заботы о путешественниках</h3>
              <p className="text-xs text-on-brand-variant leading-relaxed">Возник вопрос о транзите вашего шырдака или курьерской доставке Nomad Express? Напишите нам прямо сейчас.</p>
              <button className="bg-[#690008] text-white hover:bg-[#54020a] font-bold text-xs uppercase tracking-wider p-3 px-6 rounded-xl shadow cursor-pointer text-center">
                Связаться в Telegram-чате
              </button>
            </div>
          )}

        </div>

      </div>

      {/* MODAL 1: DETAILED PRODUCT TRACKING MODAL TIMELINE WITH ROUTING MAP GRAPHICS */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-brand-lowest border border-outline-variant-nomad max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl flex flex-col focus:outline-none"
            >
              {/* Modal header details */}
              <div className="p-6 bg-gradient-to-r from-[#690008] to-[#54020a] text-white flex items-center justify-between">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#fed488] font-black">Маршрут отслеживания</span>
                  <div className="flex items-center gap-3">
                    <h3 className="font-serif text-lg md:text-xl font-bold leading-none">{selectedOrder.id}</h3>
                    <span className="text-xs uppercase font-mono font-bold text-brand-low/80">{selectedOrder.statusText}</span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-1 px-2.5 bg-white/10 hover:bg-white/20 transition-colors uppercase font-bold text-xs tracking-wider border border-white/25 text-white cursor-pointer rounded-xl"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body: Interactive visual timeline */}
              <div className="p-6 md:p-8 space-y-8 overflow-y-auto max-h-[75vh]">

                {/* Visual Map / Line Connecting Cities representing silk road logistics */}
                <div className="p-5 bg-brand-low rounded-2xl border border-outline-variant-nomad/30 space-y-4">
                  <div className="flex justify-between items-center px-2">
                    <span className="text-[10px] text-on-brand-variant uppercase font-mono tracking-widest font-black">Служба: {selectedOrder.status === 'In Transit' ? 'Nomad Express Aviation' : 'Silk Road Ground'}</span>
                    <span className="text-[10px] font-mono text-primary font-bold">Вес: 12.8 кг</span>
                  </div>

                  {/* Connect Line Graphic */}
                  <div className="relative pt-4 pb-2">
                    <div className="h-1 bg-outline-variant-nomad/40 absolute left-8 right-8 top-1/2 -translate-y-1/2" />
                    {selectedOrder.status === 'In Transit' && (
                      <div className="h-1 bg-amber-500 absolute left-8 w-[60%] top-1/2 -translate-y-1/2" />
                    )}

                    <div className="relative flex justify-between items-center z-10">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold text-xs shadow-md">
                          <MapPinIcon className="w-4 h-4 text-[#fed488]" />
                        </div>
                        <span className="text-[10px] font-bold text-primary mt-2">Кочкор</span>
                        <span className="text-[8px] font-mono text-on-brand-variant">Отправитель</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-md ${selectedOrder.status === 'In Transit' ? 'bg-amber-500 text-white animate-pulse' : 'bg-brand-lowest border border-outline-nomad text-on-brand-variant'}`}>
                          <Compass className={`w-4 h-4 ${selectedOrder.status === 'In Transit' ? 'text-white' : 'text-on-brand-variant'}`} />
                        </div>
                        <span className="text-[10px] font-bold text-primary mt-2">Нарын</span>
                        <span className="text-[8px] font-mono text-on-brand-variant">Транзит</span>
                      </div>

                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-brand-lowest border border-outline-nomad text-on-brand-variant flex items-center justify-center font-bold text-xs">
                          <User className="w-4 h-4 text-on-brand-variant" />
                        </div>
                        <span className="text-[10px] font-bold text-primary mt-2">Бишкек</span>
                        <span className="text-[8px] font-mono text-on-brand-variant">Получатель</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vertical Timeline logs */}
                <div className="space-y-6">
                  <h4 className="font-serif text-sm font-bold text-primary uppercase tracking-wide border-b border-outline-variant-nomad/30 pb-2">История событий</h4>

                  <div className="relative border-l border-outline-variant-nomad pl-6 ml-3 space-y-6">
                    {selectedOrder.trackingSteps.map((step, idx) => {
                      const isCompleted = step.status === 'completed';
                      const isCurrent = step.status === 'current';

                      return (
                        <div key={idx} className="relative">
                          {/* Dot status */}
                          <span className={`absolute -left-[31px] top-0.5 w-4 h-4 rounded-full border-2 border-brand-lowest flex items-center justify-center transition-all ${
                            isCompleted 
                              ? 'bg-emerald-800 text-white shadow-sm shadow-emerald-800/15' 
                              : isCurrent 
                              ? 'bg-amber-500 text-white scale-110 shadow-sm shadow-amber-500/10 animate-pulse' 
                              : 'bg-brand-lowest border border-outline-nomad text-on-brand-variant'
                          }`} />

                          <div className="space-y-1">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                              <h5 className={`font-serif font-extrabold text-sm ${isCurrent ? 'text-amber-600' : isCompleted ? 'text-primary' : 'text-on-brand-variant'}`}>
                                {step.title}
                              </h5>
                              {step.date && (
                                <span className="font-mono text-[9px] text-[#775a19] bg-brand-low px-1.5 py-0.5 rounded-md self-start sm:self-center font-bold uppercase">
                                  {step.date}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-on-brand-variant leading-relaxed">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 2: LOGISTICS RATE CALCULATOR */}
      <AnimatePresence>
        {calcOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-brand-lowest border border-outline-variant-nomad max-w-md w-full rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 bg-[#690008] text-white flex justify-between items-center">
                <div className="space-y-0.5">
                  <h3 className="font-serif text-lg font-bold">Logistics Calculator</h3>
                  <span className="text-[9px] font-mono tracking-widest uppercase text-[#fed488] font-black">Расчет стоимости пути</span>
                </div>
                <button
                  onClick={() => { setCalcOpen(false); setCalcResult(null); }}
                  className="text-white hover:text-red-300 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 text-xs">
                <div className="space-y-2">
                  <label className="text-on-brand-variant font-bold uppercase tracking-wider block">Пункт отправления</label>
                  <select
                    value={calcOrigin}
                    onChange={(e) => { setCalcOrigin(e.target.value); setCalcResult(null); }}
                    className="w-full p-3 bg-brand-low border border-outline-variant-nomad/30 rounded-xl font-bold text-primary outline-none focus:border-secondary transition-all"
                  >
                    <option value="Нарын">Мастерская Нарын</option>
                    <option value="Ош">Базар Ош</option>
                    <option value="Джалал-Абад">Хаб Джалал-Абад</option>
                    <option value="Баткен">Артели Баткен</option>
                    <option value="Зарубежный Хаб">Зарубежный Хаб (Кашгар / Гуанчжоу)</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-bold uppercase text-on-brand-variant">
                    <span>Вес отправления</span>
                    <span className="font-mono text-primary">{calcWeight} кг</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="25"
                    step="0.5"
                    value={calcWeight}
                    onChange={(e) => { setCalcWeight(parseFloat(e.target.value)); setCalcResult(null); }}
                    className="w-full accent-primary bg-outline-variant-nomad/40 rounded-lg cursor-pointer h-1.5"
                  />
                  <div className="flex justify-between text-[9px] text-on-brand-variant/50 font-mono font-bold leading-none select-none">
                    <span>0.5 КГ</span>
                    <span>12 КГ</span>
                    <span>25 КГ</span>
                  </div>
                </div>

                {calcResult !== null && (
                  <div className="p-4 bg-emerald-900/5 border border-emerald-900/10 rounded-xl flex items-center justify-between text-emerald-900">
                    <div className="space-y-0.5">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-800">Итоговый тариф</span>
                      <p className="text-[10px] text-on-brand-variant">С учётом застрахованного транзита</p>
                    </div>
                    <span className="font-sans font-black text-lg text-emerald-800">{calcResult} сом</span>
                  </div>
                )}

                <button
                  onClick={handleCalculateRate}
                  className="w-full bg-[#690008] text-white hover:bg-[#54020a] hover:text-[#fed488] active:scale-[0.98] transition-all font-bold py-3.5 rounded-xl uppercase tracking-wider cursor-pointer shadow"
                >
                  Рассчитать доставку
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL 3: REWARDS REDEMPTION DETAILS */}
      <AnimatePresence>
        {rewardsOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in duration-200">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-brand-lowest border border-outline-variant-nomad max-w-md w-full rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 bg-gradient-to-r from-[#775a19] to-[#54020a] text-white flex justify-between items-center">
                <div className="space-y-0.5">
                  <h3 className="font-serif text-lg font-bold flex items-center gap-2"><Coins className="w-5 h-5 text-[#fed488]" /> Бонусная Программа</h3>
                  <span className="text-[9px] font-mono tracking-widest uppercase text-[#fed488]/80 font-black">Обмен монет Nomad Coins</span>
                </div>
                <button
                  onClick={() => { setRewardsOpen(false); setRedeemedCoupon(null); }}
                  className="text-white hover:text-red-300 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-6 text-xs text-center">
                <div className="w-12 h-12 rounded-full bg-[#fed488]/20 text-[#775a19] flex items-center justify-center font-bold text-xl mx-auto shadow-inner select-none">
                  <Coins className="w-6 h-6 animate-spin" style={{ animationDuration: '3s' }} />
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif font-bold text-sm text-primary">Ваша лояльность вознаграждается!</h4>
                  <p className="text-on-brand-variant max-w-sm mx-auto leading-relaxed text-[11px]">
                    Вы накопили <strong>2,450 Nomad Coins</strong>. Вы можете гарантированно обменять их на моментальный купон скидки при оформлении покупок!
                  </p>
                </div>

                {redeemedCoupon ? (
                  <div className="p-4 bg-emerald-950/5 border border-emerald-900/10 rounded-xl space-y-1 flex flex-col items-center">
                    <CheckCircle2 className="w-6 h-6 text-emerald-800 animate-scale-up" />
                    <span className="text-[10px] uppercase font-mono font-bold text-emerald-800">Активирован Купон</span>
                    <span className="font-mono text-base font-black tracking-widest text-[#775a19] cursor-copy bg-[#fed488]/20 px-3 py-1 rounded border border-[#fed488] mt-1 pr-4">{redeemedCoupon}</span>
                    <p className="text-[8px] text-on-brand-variant mt-1 italic">Скопируйте код и введите его в поле промокода в корзине!</p>
                  </div>
                ) : (
                  <div className="p-4 bg-brand-low rounded-xl text-left space-y-4">
                    <div className="flex justify-between items-center border-b border-outline-variant-nomad/30 pb-2.5">
                      <div className="space-y-0.5">
                        <span className="font-serif font-black text-sm text-primary">Скидка 500 сом</span>
                        <p className="text-[9px] text-on-brand-variant/70">Стоимость: 500 Nomad Coins</p>
                      </div>
                      <button
                        onClick={handleRedeemRewards}
                        className="bg-[#775a19] hover:bg-[#8d6a1d] text-white font-bold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-sm"
                      >
                        Обменять
                      </button>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="space-y-0.5">
                        <span className="font-serif font-black text-sm text-primary">Скидка 10% на чек</span>
                        <p className="text-[9px] text-on-brand-variant/70">Стоимость: 1000 Nomad Coins</p>
                      </div>
                      <button
                        onClick={() => setRedeemedCoupon('SILKROAD')}
                        className="bg-[#775a19] hover:bg-[#8d6a1d] text-white font-bold text-[10px] uppercase tracking-wider py-1.5 px-3 rounded-lg shadow-sm"
                      >
                        Обменять
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
