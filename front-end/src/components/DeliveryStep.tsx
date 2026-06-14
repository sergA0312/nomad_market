import { MapPin, Plus, CheckCircle2, Truck } from 'lucide-react';
import { Address, ShippingMethod, PaymentMethod, CheckoutState, PaymentType } from '../types';

interface DeliveryStepProps {
  state: CheckoutState;
  savedAddresses: Address[];
  shippingMethods: ShippingMethod[];
  paymentMethods: PaymentMethod[];
  onChangeState: (updater: Partial<CheckoutState>) => void;
  onNext: () => void;
}

export default function DeliveryStep({
  state,
  savedAddresses,
  shippingMethods,
  paymentMethods,
  onChangeState,
  onNext
}: DeliveryStepProps) {

  const handleSelectAddress = (id: string) => {
    onChangeState({
      selectedAddressId: id,
      useFormAddress: false
    });
  };

  const handleToggleAddForm = () => {
    onChangeState({
      useFormAddress: true,
      selectedAddressId: '' // deselect card
    });
  };

  const handleFormChange = (field: string, value: string) => {
    onChangeState({
      newAddressForm: {
        ...state.newAddressForm,
        [field]: value
      }
    });
  };

  const handleSelectShipping = (id: string) => {
    onChangeState({ selectedShippingId: id });
  };

  const handleSelectPayment = (id: PaymentType) => {
    onChangeState({ selectedPaymentId: id });
  };

  const isFormValid = () => {
    if (state.useFormAddress) {
      const { fullName, city, postalCode, addressLine } = state.newAddressForm;
      return fullName.trim() !== '' && city.trim() !== '' && postalCode.trim() !== '' && addressLine.trim() !== '';
    }
    return state.selectedAddressId !== '';
  };

  return (
    <div className="space-y-12">

      {/* Section 1: Shipping Address */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-xl md:text-2xl text-primary font-bold">
            Адрес доставки
          </h2>
          <div className="oymo-divider flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Saved Address Cards */}
          {savedAddresses.map((addr) => {
            const isSelected = !state.useFormAddress && state.selectedAddressId === addr.id;
            return (
              <div
                key={addr.id}
                onClick={() => handleSelectAddress(addr.id)}
                className={`p-6 rounded-xl border-2 transition-all cursor-pointer relative ${
                  isSelected 
                    ? 'border-primary bg-brand-lowest shadow-md scale-[1.01]' 
                    : 'border-outline-variant-nomad/40 bg-brand-surface opacity-80 hover:opacity-100 hover:border-outline-nomad'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-4 right-4 text-primary">
                    <CheckCircle2 className="w-5 h-5 fill-primary text-white" />
                  </span>
                )}
                <p className="font-bold text-sm mb-2 text-on-brand">Основной адрес</p>
                <p className="text-xs text-on-brand-variant font-medium">{addr.fullName}</p>
                <p className="text-xs text-on-brand-variant mt-1">{addr.addressLine}</p>
                <p className="text-xs text-on-brand-variant">{addr.city}, {addr.postalCode}</p>
                <p className="text-xs text-on-brand-variant font-semibold mt-1">{addr.country}</p>
              </div>
            );
          })}

          {/* Add New Address trigger card */}
          <div
            onClick={handleToggleAddForm}
            className={`p-6 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group ${
              state.useFormAddress 
                ? 'border-primary bg-brand-lowest text-primary' 
                : 'border-outline-nomad bg-brand-surface text-on-brand-variant hover:bg-brand-low/40'
            }`}
          >
            <MapPin className={`w-6 h-6 group-hover:text-primary transition-colors ${state.useFormAddress ? 'text-primary' : 'text-on-brand-variant/60'}`} />
            <span className="font-bold text-xs tracking-wider uppercase group-hover:text-primary transition-colors">
              Добавить новый адрес
            </span>
          </div>
        </div>

        {/* Dynamic New Address Form Details */}
        {(state.useFormAddress) && (
          <div className="p-6 bg-brand-lowest border border-outline-variant-nomad/40 rounded-xl space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <h4 className="font-bold text-xs uppercase tracking-wider text-primary">
              Заполнение нового адреса доставки
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-bold text-on-brand mb-1 uppercase tracking-wider">
                  ФИО получателя
                </label>
                <input
                  type="text"
                  placeholder="Введите полное имя получателя"
                  value={state.newAddressForm.fullName}
                  onChange={(e) => handleFormChange('fullName', e.target.value)}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-3 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/25 rounded-t"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-brand mb-1 uppercase tracking-wider">
                  Город
                </label>
                <input
                  type="text"
                  placeholder="Например, Бишкек, Ош, Каракол"
                  value={state.newAddressForm.city}
                  onChange={(e) => handleFormChange('city', e.target.value)}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-3 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/25 rounded-t"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-on-brand mb-1 uppercase tracking-wider">
                  Почтовый индекс
                </label>
                <input
                  type="text"
                  placeholder="720000"
                  value={state.newAddressForm.postalCode}
                  onChange={(e) => handleFormChange('postalCode', e.target.value)}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-3 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/25 rounded-t"
                />
              </div>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-bold text-on-brand mb-1 uppercase tracking-wider">
                  Адрес (улица, дом, квартира)
                </label>
                <input
                  type="text"
                  placeholder="Напр: ул. Киевская 114, кв 5"
                  value={state.newAddressForm.addressLine}
                  onChange={(e) => handleFormChange('addressLine', e.target.value)}
                  className="w-full bg-brand-low border-b-2 border-outline-variant-nomad focus:border-primary px-4 py-3 text-sm outline-none transition-all focus:ring-1 focus:ring-primary/25 rounded-t"
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Section 2: Shipping Methods */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-xl md:text-2xl text-primary font-bold">
            Способ доставки
          </h2>
          <div className="oymo-divider flex-grow"></div>
        </div>

        <div className="space-y-4">
          {shippingMethods.map((method) => {
            const isSelected = state.selectedShippingId === method.id;
            return (
              <label
                key={method.id}
                className={`flex items-start md:items-center p-5 rounded-xl border transition-all cursor-pointer group ${
                  isSelected 
                    ? 'border-primary bg-brand-lowest shadow-sm' 
                    : 'border-outline-variant-nomad/30 bg-brand-surface hover:border-outline-nomad'
                }`}
              >
                <input
                  type="radio"
                  name="shipping_method"
                  checked={isSelected}
                  onChange={() => handleSelectShipping(method.id)}
                  className="mt-1 md:mt-0 w-4 h-4 text-primary focus:ring-primary border-outline-variant-nomad"
                />
                <div className="ml-5 flex-grow">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-on-brand group-hover:text-primary transition-colors">
                      {method.name}
                    </span>
                    <span className="text-primary font-bold text-sm shrink-0 font-sans">
                      {method.price === 0 ? 'Бесплатно' : `${method.price} сом`}
                    </span>
                  </div>
                  <p className="text-xs text-on-brand-variant mt-1 leading-relaxed">
                    {method.description}
                  </p>
                </div>
              </label>
            );
          })}
        </div>
      </section>

      {/* Section 3: Payment Methods Selection */}
      <section className="space-y-6">
        <div className="flex items-center gap-4">
          <h2 className="font-serif text-xl md:text-2xl text-primary font-bold">
            Способ оплаты
          </h2>
          <div className="oymo-divider flex-grow"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {paymentMethods.map((method) => {
            const isSelected = state.selectedPaymentId === method.id;
            return (
              <div
                key={method.id}
                onClick={() => handleSelectPayment(method.id)}
                className={`p-5 rounded-xl border flex flex-col items-center justify-center gap-4 cursor-pointer text-center transition-all ${
                  isSelected 
                    ? 'border-2 border-primary bg-secondary-container/10 shadow-md scale-[1.01]' 
                    : 'border-outline-variant-nomad/30 bg-brand-surface hover:shadow-md hover:border-outline-nomad'
                }`}
              >
                {/* Dynamically render payment icon background & foreground */}
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  isSelected 
                    ? 'bg-primary text-white' 
                    : 'bg-brand-low text-primary'
                }`}>
                  <span className="text-xs">
                    {method.id === 'card' && <Truck className="w-5 h-5 -rotate-12" />}
                    {method.id === 'coins' && <span className="text-sm font-semibold font-serif">NC</span>}
                    {method.id === 'wallet' && <span className="text-xs font-mono font-bold">О!эл</span>}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-xs uppercase tracking-wider text-on-brand">
                    {method.name}
                  </h4>
                  <p className="text-[10px] text-on-brand-variant mt-1 max-w-[150px] mx-auto leading-normal">
                    {method.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Button proceed */}
      <div className="pt-6">
        <button
          onClick={onNext}
          disabled={!isFormValid()}
          className={`w-full md:w-auto bg-primary text-white hover:opacity-90 active:scale-[0.98] transition-all px-12 py-4 rounded-xl font-bold text-sm uppercase tracking-wider shadow-md hover:shadow-lg ${
            !isFormValid() ? 'opacity-50 cursor-not-allowed' : ''
          }`}
        >
          Продолжить к оплате
        </button>
      </div>

    </div>
  );
}
