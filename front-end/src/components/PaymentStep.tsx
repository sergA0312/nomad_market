import { useState } from 'react';
import { CheckoutState, PaymentType } from '../types';
import { CreditCard, Wallet, HelpCircle, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

interface PaymentStepProps {
  state: CheckoutState;
  onChangeState: (updater: Partial<CheckoutState>) => void;
  onPrev: () => void;
  onNext: () => void;
  totalPrice: number;
}

export default function PaymentStep({
  state,
  onChangeState,
  onPrev,
  onNext,
  totalPrice
}: PaymentStepProps) {
  const [activeTab, setActiveTab] = useState<PaymentType>(state.selectedPaymentId);
  const [showQR, setShowQR] = useState(false);
  const [coinsApplied, setCoinsApplied] = useState(false);

  const handleTabChange = (tab: PaymentType) => {
    setActiveTab(tab);
    onChangeState({ selectedPaymentId: tab });
  };

  const handleCardFieldChange = (field: string, value: string) => {
    // Format input strings (like spacing for card numbers)
    let formatted = value;
    if (field === 'number') {
      formatted = value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim().substring(0, 19);
    } else if (field === 'expiry') {
      formatted = value.replace(/\s?/g, '').replace(/(\d{2})/, '$1/').trim().substring(0, 5);
      if (formatted.endsWith('/')) formatted = formatted.substring(0, 2);
    } else if (field === 'cvc') {
      formatted = value.replace(/\D/g, '').substring(0, 3);
    }
    onChangeState({
      cardInfo: {
        ...state.cardInfo,
        [field]: formatted
      }
    });
  };

  const handleInputChange = (category: 'coinsInfo' | 'walletInfo' | 'cardInfo', field: string, value: string) => {
    onChangeState({
      [category]: {
        // @ts-ignore
        ...state[category],
        [field]: value
      }
    });
  };

  const handleNotesChange = (val: string) => {
    onChangeState({ orderNotes: val });
  };

  const isFormValid = () => {
    if (state.selectedPaymentId === 'card') {
      const { number, expiry, cvc, cardholder } = state.cardInfo;
      return number.length >= 16 && expiry.includes('/') && cvc.length === 3 && cardholder.trim().length > 2;
    } else if (state.selectedPaymentId === 'coins') {
      const { username, pincode } = state.coinsInfo;
      return username.trim().length > 2 && pincode.length >= 4;
    } else if (state.selectedPaymentId === 'wallet') {
      const { phoneNumber } = state.walletInfo;
      return phoneNumber.replace(/\D/g, '').length >= 9;
    }
    return true;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <button
          onClick={onPrev}
          className="p-2 -ml-2 text-on-brand-variant hover:text-primary transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider"
        >
          <ArrowLeft className="w-4 h-4" /> Назад
        </button>
        <h2 className="font-serif text-xl md:text-2xl text-primary font-bold">
          Детали оплаты
        </h2>
        <div className="oymo-divider flex-grow"></div>
      </div>

      {/* Tabs list to select or filter payments */}
      <div className="flex border-b border-outline-variant-nomad/30 gap-1 overflow-x-auto scrollbar-thin">
        <button
          onClick={() => handleTabChange('card')}
          className={`px-4 pb-3 text-xs uppercase font-bold tracking-wider border-b-2 transition-all shrink-0 ${
            activeTab === 'card' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-on-brand-variant hover:text-primary'
          }`}
        >
          Кредитная карта
        </button>
        <button
          onClick={() => handleTabChange('coins')}
          className={`px-4 pb-3 text-xs uppercase font-bold tracking-wider border-b-2 transition-all shrink-0 ${
            activeTab === 'coins' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-on-brand-variant hover:text-primary'
          }`}
        >
          Nomad Coins (Клуб лояльности)
        </button>
        <button
          onClick={() => handleTabChange('wallet')}
          className={`px-4 pb-3 text-xs uppercase font-bold tracking-wider border-b-2 transition-all shrink-0 ${
            activeTab === 'wallet' 
              ? 'border-primary text-primary' 
              : 'border-transparent text-on-brand-variant hover:text-primary'
          }`}
        >
          Мобильный кошелек
        </button>
      </div>

      {/* RENDER VIEWS ACCORDINGLY */}
      <div className="space-y-6">

        {/* CREDIT CARD VIEW */}
        {activeTab === 'card' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

            {/* Form details input */}
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
                  Имя владельца карты
                </label>
                <input
                  type="text"
                  placeholder="AZAMAT BAKIROV"
                  value={state.cardInfo.cardholder}
                  onChange={(e) => handleCardFieldChange('cardholder', e.target.value.toUpperCase())}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-2.5 text-sm outline-none uppercase font-mono tracking-widest"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
                  Номер карты
                </label>
                <input
                  type="text"
                  placeholder="0000 0000 0000 0000"
                  value={state.cardInfo.number}
                  onChange={(e) => handleCardFieldChange('number', e.target.value)}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-2.5 text-sm outline-none font-mono tracking-widest"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
                    Срок действия
                  </label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={state.cardInfo.expiry}
                    onChange={(e) => handleCardFieldChange('expiry', e.target.value)}
                    className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-2.5 text-sm outline-none font-mono text-center tracking-widest"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
                    CVC / CVV
                  </label>
                  <input
                    type="password"
                    placeholder="***"
                    value={state.cardInfo.cvc}
                    onChange={(e) => handleCardFieldChange('cvc', e.target.value)}
                    className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-2.5 text-sm outline-none font-mono text-center tracking-widest"
                  />
                </div>
              </div>
            </div>

            {/* Credit Card layout schema */}
            <div className="p-6 h-52 bg-gradient-to-br from-primary via-[#4d0006] to-[#250103] text-white rounded-2xl shadow-xl flex flex-col justify-between relative overflow-hidden group border border-amber-500/30">

              {/* Oimo background pattern embedded */}
              <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-color-dodge scale-150 transition-transform duration-700 group-hover:scale-[1.65]">
                <div className="w-full h-full bg-repeat" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='30' viewBox='0 0 60 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0c-5 0-10 5-10 10s5 10 10 10 10-5 10-10-5-10-10-10zm0 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z' fill='%23fed488' fill-opacity='1'/%3E%3C/svg%3E")`
                }}></div>
              </div>

              {/* Gold Badge accent */}
              <div className="flex justify-between items-start z-10">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#fed488]">Nomad Card</span>
                  <span className="font-serif text-sm italic">Silk Road Premium</span>
                </div>
                <div className="w-9 h-6 bg-[#fed488]/30 border border-[#fed488] rounded-md backdrop-blur-sm shadow flex items-center justify-center">
                  <span className="text-[9px] font-bold text-white tracking-tighter">COIN</span>
                </div>
              </div>

              <div className="font-mono text-lg tracking-widest mt-4 text-center z-10 font-bold">
                {state.cardInfo.number || '•••• •••• •••• ••••'}
              </div>

              <div className="flex justify-between items-end mt-4 z-10">
                <div>
                  <div className="text-[8px] uppercase tracking-wider text-amber-100/60 font-medium">Cardholder</div>
                  <div className="font-mono text-xs tracking-wider line-clamp-1">{state.cardInfo.cardholder || 'AZAMAT BAKIROV'}</div>
                </div>
                <div className="text-right">
                  <div className="text-[8px] uppercase tracking-wider text-amber-100/60 font-medium font-sans">Expires</div>
                  <div className="font-mono text-xs font-semibold">{state.cardInfo.expiry || 'MM/YY'}</div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* NOMAD COINS LOYALTY VIEW */}
        {activeTab === 'coins' && (
          <div className="p-6 bg-brand-lowest border border-outline-variant-nomad/40 rounded-xl space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-secondary/15 text-secondary flex items-center justify-center font-bold font-serif shadow-sm">NC</span>
              <div>
                <h4 className="font-bold text-sm text-on-brand">Клуб путешественников Nomad Market</h4>
                <p className="text-xs text-on-brand-variant">Ваш текущий баланс: <strong className="text-secondary">5,450 NC</strong> (1 Nomad Coin = 1 сом)</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
                  Имя пользователя / ID аккаунта
                </label>
                <input
                  type="text"
                  placeholder="azamat.bakirov"
                  value={state.coinsInfo.username}
                  onChange={(e) => handleInputChange('coinsInfo', 'username', e.target.value)}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-2 text-sm outline-none font-mono"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
                  Защитный PIN-код
                </label>
                <input
                  type="password"
                  placeholder="••••"
                  maxLength={4}
                  value={state.coinsInfo.pincode}
                  onChange={(e) => handleInputChange('coinsInfo', 'pincode', e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-2 text-sm outline-none text-center font-mono tracking-widest"
                />
              </div>
            </div>

            <div className="p-4 bg-brand-surface rounded-lg border border-outline-variant-nomad/30 mt-4 flex justify-between items-center flex-wrap gap-4">
              <div className="text-xs text-on-brand-variant max-w-sm">
                Вы можете полностью оплатить заказ монетами Nomad Coins. С Вашего счета будет списано <strong className="text-primary">{totalPrice} NC</strong>.
              </div>
              <button
                type="button"
                onClick={() => setCoinsApplied(!coinsApplied)}
                disabled={!state.coinsInfo.username || state.coinsInfo.pincode.length < 4}
                className={`text-xs font-bold px-4 py-2.5 rounded-lg border transition-all ${
                  coinsApplied 
                    ? 'bg-green-700 text-white border-green-700' 
                    : 'border-secondary text-secondary hover:bg-secondary/10'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {coinsApplied ? '✓ Монеты применены' : 'Списать монеты'}
              </button>
            </div>
          </div>
        )}

        {/* MOBILE WALLETS VIEW */}
        {activeTab === 'wallet' && (
          <div className="p-6 bg-brand-lowest border border-outline-variant-nomad/40 rounded-xl space-y-6">
            <div>
              <h4 className="font-bold text-sm text-on-brand">Оплата по номеру телефона в Кыргызстане</h4>
              <p className="text-xs text-on-brand-variant">Выберите платежного провайдера и введите номер</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => handleInputChange('walletInfo', 'provider', 'elsom')}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                  state.walletInfo.provider === 'elsom' 
                    ? 'border-2 border-primary bg-secondary-container/10' 
                    : 'border-outline-variant-nomad/40 bg-brand-surface hover:bg-brand-low/50'
                }`}
              >
                <span className="font-serif font-black text-[#567]">Элсом</span>
                <span className="text-[10px] text-on-brand-variant font-medium">Вкусная комиссия 0%</span>
              </button>
              <button
                onClick={() => handleInputChange('walletInfo', 'provider', 'omoney')}
                className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-2 transition-all ${
                  state.walletInfo.provider === 'omoney' 
                    ? 'border-2 border-primary bg-secondary-container/10' 
                    : 'border-outline-variant-nomad/40 bg-brand-surface hover:bg-brand-low/50'
                }`}
              >
                <span className="font-sans font-extrabold text-[#d22]">О!Деньги</span>
                <span className="text-[10px] text-on-brand-variant font-medium">Быстро и надежно</span>
              </button>
            </div>

            <div className="max-w-md mx-auto space-y-3">
              <label className="block text-xs font-bold text-on-brand uppercase tracking-wider text-center">
                Номер мобильного телефона (996)
              </label>
              <div className="flex">
                <span className="bg-brand-low border-2 border-r-0 border-outline-variant-nomad px-3 py-2 text-sm text-on-brand-variant font-medium rounded-l flex items-center">
                  +996
                </span>
                <input
                  type="text"
                  placeholder="555 123 456"
                  value={state.walletInfo.phoneNumber}
                  onChange={(e) => handleInputChange('walletInfo', 'phoneNumber', e.target.value.replace(/\D/g, '').substring(0, 9))}
                  className="flex-grow bg-brand-low border-2 border-outline-variant-nomad focus:border-primary px-4 py-2 text-sm outline-none rounded-r font-mono tracking-widest focus:ring-1 focus:ring-primary/25"
                />
              </div>
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setShowQR(!showQR)}
                disabled={state.walletInfo.phoneNumber.length < 9}
                className="text-xs font-semibold text-secondary hover:underline flex items-center justify-center gap-1.5 mx-auto disabled:opacity-40"
              >
                {showQR ? 'Скрыть QR-код для сканирования' : 'Показать QR-код для оплаты через приложение'}
              </button>

              {showQR && (
                <div className="mt-4 p-4 border border-outline-variant-nomad/40 rounded-xl max-w-xs mx-auto space-y-3 bg-white shadow-md animate-in zoom-in duration-300">
                  <div className="w-40 h-40 bg-gray-200 mx-auto flex items-center justify-center border border-gray-300 text-xs text-on-brand-variant font-mono relative">
                    {/* Simulated QR block code */}
                    <div className="absolute inset-2 border-2 border-primary/20 bg-repeat bg-[linear-gradient(45deg,#000_25%,transparent_25%),linear-gradient(-45deg,#000_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#000_75%),linear-gradient(-45deg,transparent_75%,#000_75%)] bg-[size:10px_10px]" />
                    <span className="bg-white rounded px-2 py-1 z-10 font-bold text-[10px]">NOMAD QR PAY</span>
                  </div>
                  <p className="text-[10px] text-on-brand-variant leading-snug">
                    Откройте приложение {state.walletInfo.provider === 'elsom' ? 'Элсом' : 'О!Деньги'}, выберите Сканнер и наведите на этот код.
                  </p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

      {/* Optional Order notes comment section */}
      <div className="p-6 bg-brand-low/50 rounded-xl space-y-2 border border-outline-variant-nomad/35">
        <label className="block text-xs font-bold text-on-brand uppercase tracking-wider">
          Примечание к заказу (Необязательно)
        </label>
        <textarea
          placeholder="Например, код домофона, пожелания курьеру по бесконтактной доставке..."
          value={state.orderNotes || ''}
          onChange={(e) => handleNotesChange(e.target.value)}
          rows={3}
          className="w-full bg-brand-lowest border border-outline-variant-nomad/80 rounded-lg p-3 text-xs outline-none focus:border-primary transition-all focus:ring-1 focus:ring-primary/25 resize-none"
        />
      </div>

      {/* Bottom navigation buttons */}
      <div className="flex gap-4 items-center flex-wrap pt-4">
        <button
          onClick={onPrev}
          className="bg-brand-surface border border-outline-nomad text-on-brand hover:bg-brand-low active:scale-[0.98] transition-all px-8 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider"
        >
          Назад к доставке
        </button>
        <button
          onClick={onNext}
          disabled={!isFormValid()}
          className={`bg-primary text-white hover:opacity-90 active:scale-[0.98] transition-all px-12 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider shadow-md hover:shadow-lg ${
            !isFormValid() ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Продолжить к проверке
        </button>
      </div>

    </div>
  );
}
