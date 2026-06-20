import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';

import Header from './components/Header';
import Footer from './components/Footer';
import SuccessStep from './components/SuccessStep';

import Home from './pages/Home';
import Category from './pages/Category';
import Cart from './pages/Cart';
import CheckoutPage from './pages/CheckoutPage';
import Profile from './pages/Profile';
import ProductDetail from './pages/ProductDetali.tsx';

import { CartItem, Address, ShippingMethod, PaymentMethod, CheckoutState, PaymentType, Product } from './types';
import { INITIAL_PRODUCTS, SAVED_ADDRESSES, SHIPPING_METHODS, PAYMENT_METHODS } from './data';

type ViewType = 'home' | 'cart' | 'profile' | 'checkout' | 'success' | 'detail';

export default function App() {
  // Navigation Routing State
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart products state (ЭТО ВАША КОРЗИНА)
  const [products, setProducts] = useState<CartItem[]>(INITIAL_PRODUCTS);

  // === ЗАПРОС К РЕАЛЬНОМУ БЭКЕНДУ DJANGO ===
  const { data: catalogProducts = [], isLoading } = useQuery({
    queryKey: ["catalog"],
    queryFn: async () => {
      const res = await fetch("https://nomad-market-3ujw.onrender.com/api/products/");
      if (!res.ok) throw new Error("Ошибка при загрузке товаров");
      return res.json();
    }
  }); // <--- ВОТ ЭТИХ СКОБОК НЕ ХВАТАЛО! ИЗ-ЗА НИХ БЫЛИ ОШИБКИ.
  // =========================================

  // Checkout wizard state
  const [checkout, setCheckout] = useState<CheckoutState>({
    step: 1,
    selectedAddressId: 'addr_default',
    newAddressForm: {
      fullName: '',
      city: '',
      postalCode: '',
      addressLine: ''
    },
    useFormAddress: false,
    selectedShippingId: 'nomad_express',
    selectedPaymentId: 'card',
    cardInfo: {
      number: '',
      expiry: '',
      cvc: '',
      cardholder: ''
    },
    coinsInfo: {
      username: '',
      pincode: ''
    },
    walletInfo: {
      provider: 'elsom',
      phoneNumber: ''
    },
    isProcessing: false,
    orderNotes: '',
    promoCode: '',
    discountApplied: 0
  });

  const [promoError, setPromoError] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  // Auto generate order number when entering success view
  useEffect(() => {
    if (activeView === 'success' && !orderNumber) {
      const generated = 'NM-' + Math.floor(Math.random() * 900000 + 100000);
      setOrderNumber(generated);
    }
  }, [activeView, orderNumber]);

  // Handle Cart item updates
  const handleUpdateQuantity = (id: string, delta: number) => {
    setProducts(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const handleRemoveItem = (id: string) => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  const handleAddProduct = (item: CartItem) => {
    setProducts(prev => {
      const exist = prev.find(i => i.id === item.id);
      if (exist) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i);
      }
      return [...prev, item];
    });
  };

  // Promo code discounts
  const handleApplyPromoCode = (code: string) => {
    setPromoError('');
    const subtotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const upperCode = code.toUpperCase();

    if (upperCode === 'OIMO') {
      setCheckout(prev => ({
        ...prev,
        promoCode: 'OIMO',
        discountApplied: Math.min(subtotal, 500)
      }));
    } else if (upperCode === 'SILKROAD') {
      setCheckout(prev => ({
        ...prev,
        promoCode: 'SILKROAD',
        discountApplied: Math.round(subtotal * 0.10)
      }));
    } else {
      setPromoError('Недействительный промокод. Попробуйте OIMO (500 сом) или SILKROAD (10%)');
    }
  };

  // Checkout state transitions
  const handleStateChange = (updater: Partial<CheckoutState>) => {
    setCheckout(prev => ({ ...prev, ...updater }));
  };

  const handleNextStep = () => {
    setCheckout(prev => {
      const current = prev.step;
      if (current === 1) return { ...prev, step: 2 };
      if (current === 2) return { ...prev, step: 3 };
      return prev;
    });
  };

  const handlePrevStep = () => {
    setCheckout(prev => {
      const current = prev.step;
      if (current === 2) return { ...prev, step: 1 };
      if (current === 3) return { ...prev, step: 2 };
      return prev;
    });
  };
const handleSubmitOrder = async () => {
    // Включаем анимацию загрузки
    setCheckout(prev => ({ ...prev, isProcessing: true }));

    try {
      // Собираем данные для бэкенда
      const payload = {
        items: products, // Наша корзина
        shippingMethod: checkout.selectedShippingId,
        paymentMethod: checkout.selectedPaymentId,
        // Адрес пока отправляем просто для вида, позже добавим в БД
        address: checkout.useFormAddress ? checkout.newAddressForm : checkout.selectedAddressId
      };

      // Делаем реальный POST запрос к Django
      const res = await fetch('https://nomad-market-3ujw.onrender.com/api/checkout/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (data.success) {
        // Заказ успешно создан в БД!
        setOrderNumber(data.order_id); // Берем номер из БД

        // Переходим на страницу успеха
        setCheckout(prev => ({
          ...prev,
          isProcessing: false,
          step: 4
        }));
        setActiveView('success');

        // Очищаем корзину после успешной покупки
        setProducts([]);
      } else {
        alert("Ошибка при оформлении заказа: " + data.error);
        setCheckout(prev => ({ ...prev, isProcessing: false }));
      }
    } catch (err) {
       console.error("Ошибка сети:", err);
       alert("Не удалось связаться с сервером.");
       setCheckout(prev => ({ ...prev, isProcessing: false }));
    }
  };

  const handleResetCheckout = () => {
    setProducts(INITIAL_PRODUCTS);
    setOrderNumber('');
    setActiveView('home');
    setCheckout({
      step: 1,
      selectedAddressId: 'addr_default',
      newAddressForm: {
        fullName: '',
        city: '',
        postalCode: '',
        addressLine: ''
      },
      useFormAddress: false,
      selectedShippingId: 'nomad_express',
      selectedPaymentId: 'card',
      cardInfo: {
        number: '',
        expiry: '',
        cvc: '',
        cardholder: ''
      },
      coinsInfo: {
        username: '',
        pincode: ''
      },
      walletInfo: {
        provider: 'elsom',
        phoneNumber: ''
      },
      isProcessing: false,
      orderNotes: '',
      promoCode: '',
      discountApplied: 0
    });
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActiveView('detail');
  };

  const cartItemsCount = products.reduce((acc, item) => acc + item.quantity, 0);

  // Compute checkout success address details
  const successAddress = checkout.useFormAddress
    ? {
        fullName: checkout.newAddressForm.fullName,
        addressLine: checkout.newAddressForm.addressLine,
        city: checkout.newAddressForm.city,
        postalCode: checkout.newAddressForm.postalCode,
        country: 'Кыргызстан'
      }
    : SAVED_ADDRESSES.find(a => a.id === checkout.selectedAddressId) || SAVED_ADDRESSES[0];

  const activeShippingObj = SHIPPING_METHODS.find(s => s.id === checkout.selectedShippingId) || SHIPPING_METHODS[0];
  const itemsSubtotal = products.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const activeShippingCost = products.length === 0 ? 0 : activeShippingObj.price;
  const activeTax = Math.round(itemsSubtotal * 0.12);
  const currentTotal = Math.max(0, itemsSubtotal + activeShippingCost + activeTax - checkout.discountApplied);

  return (
    <div className="bg-brand-bg text-on-brand min-h-screen flex flex-col font-sans">

      {/* Header navigation component */}
      <Header
        cartCount={cartItemsCount}
        onHomeClick={() => setActiveView('home')}
        onCartClick={() => setActiveView('cart')}
        onProfileClick={() => setActiveView('profile')}
        activeView={activeView}
      />

      <main className="flex-grow max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 w-full">
        <AnimatePresence mode="wait">

          {/* VIEW: HOME CATALOG */}
          {activeView === 'home' && (
            <motion.div
              key="view-home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Home
                products={catalogProducts} // ПЕРЕДАЕМ ТОВАРЫ ИЗ DJANGO!
                isLoading={isLoading}
                onSelectProduct={handleSelectProduct}
                onNavigateToCart={() => setActiveView('cart')}
                favoritesCount={1}
              />
            </motion.div>
          )}
        {/* VIEW: DETAIL PAGE */}
          {activeView === 'detail' && selectedProduct && (
            <motion.div
              key="view-detail"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ProductDetail
                product={selectedProduct}
                onNavigate={(page: ViewType) => setActiveView(page)}
                onAddToCart={(id: string, qty: number) => {
                  // Преобразуем товар из базы в формат корзины
                  handleAddProduct({
                    id: selectedProduct.id.toString(),
                    productId: selectedProduct.id.toString(),
                    title: selectedProduct.name_ru || selectedProduct.title || 'Товар',
                    price: selectedProduct.price_kgs || selectedProduct.price || 0,
                    quantity: qty,
                    imageUrl: selectedProduct.img_url || selectedProduct.imageUrl || ''
                  });
                  // После добавления можем перекинуть в корзину
                  setActiveView('cart');
                }}
                lang="ru"
              />
            </motion.div>
          )}

          {/* VIEW: SHOPPING CART */}
          {activeView === 'cart' && (
            <motion.div
              key="view-cart"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Cart
                items={products}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onBackToCatalog={() => setActiveView('home')}
                onStartCheckout={() => {
                  setCheckout(prev => ({ ...prev, step: 1 }));
                  setActiveView('checkout');
                }}
              />
            </motion.div>
          )}

          {/* VIEW: STEPPER CHECKOUT WIZARD */}
          {activeView === 'checkout' && (
            <motion.div
              key="view-checkout"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CheckoutPage
                checkout={checkout}
                onChangeState={handleStateChange}
                onNext={handleNextStep}
                onPrev={handlePrevStep}
                onSubmit={handleSubmitOrder}
                products={products}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onApplyPromoCode={handleApplyPromoCode}
                discountApplied={checkout.discountApplied}
                promoError={promoError}
                onAddProduct={handleAddProduct}
              />
            </motion.div>
          )}

          {/* VIEW: PROFILE LOGISTICS TRACKING */}
          {activeView === 'profile' && (
            <motion.div
              key="view-profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <Profile
                onSelectProduct={handleSelectProduct}
              />
            </motion.div>
          )}

          {/* VIEW: SUCCESS STICKER RECEIPT */}
          {activeView === 'success' && (
            <motion.div
              key="view-success"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <SuccessStep
                orderId={orderNumber}
                items={products}
                address={successAddress}
                shippingMethod={activeShippingObj}
                paymentType={checkout.selectedPaymentId}
                totalPrice={currentTotal}
                onReset={handleResetCheckout}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer component */}
      <Footer />

    </div>
  );
}