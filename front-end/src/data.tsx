import { CartItem, Address, ShippingMethod, PaymentMethod, Product, Order } from './types';

export const CATALOG_PRODUCTS: Product[] = [
  {
    id: 'cat_1',
    title: 'Кыргызский калпак',
    price: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop', // Beautiful felt work background
    description: 'Аутентичный войлочный головной убор. 100% шерсть мериноса, ручная вышивка.',
    fullDescription: 'Традиционный кыргызский калпак, созданный вручную мастерицами из Нарынской области. Изготовлен из тончайшего белого войлока (натуральная шерсть). Узоры вышиты шелковыми нитями и несут в себе глубокий сакральный смысл традиций кочевников. Обладает высокими теплоизоляционными свойствами.',
    category: 'Одежда',
    rating: 4.9,
    materials: '100% шерсть мериноса, хлопковая подкладка, шелковая нить'
  },
  {
    id: 'cat_2',
    title: 'Серебряный браслет',
    price: 12200,
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop', // Silver jewelry ring craft
    description: 'Национальный филигранный браслет из серебра 925 пробы с чернением.',
    fullDescription: 'Изысканный кыргызский браслет "Билерик", выполненный в технике сквозной скани и зерни с традиционным чернением. Серебряные узоры закручены в традиционный орнамент "Оймо". Каждое изделие уникально и хранит тепло рук ювелира.',
    category: 'Украшения',
    rating: 5.0,
    materials: 'Серебро 925 пробы, гравировка, декоративное чернение'
  },
  {
    id: 'cat_3',
    title: 'Кожаный блокнот',
    price: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=600&auto=format&fit=crop', // Leather notebook journal
    description: 'Блокнот странника в обложке из натуральной телячьей кожи ручной выделки.',
    fullDescription: 'Надежный спутник для записей и зарисовок. Обложка из плотной шорно-седельной кожи с тиснением в виде солярных эмблем кочевников. Внутри — 120 листов дизайнерской крафтовой бумаги без разметки, прошитых надежным ручным седельным швом.',
    category: 'Аксессуары',
    rating: 4.8,
    materials: 'Натуральная кожа КРС, латунная фурнитура, крафтовая бумага 120 г/м²'
  },
  {
    id: 'cat_4',
    title: 'Керамическая ваза',
    price: 5600,
    imageUrl: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=600&auto=format&fit=crop', // Ceramic craft
    description: 'Напольная или настольная ваза из выжженной глины с росписью ангобом.',
    fullDescription: 'Глиняная ваза, обожженная при температуре 1050 градусов. Покрыта экологичной художественной глазурью лазурных оттенков озера Иссык-Куль. Орнамент нанесен художником-керамистом вручную перед обжигом.',
    category: 'Интерьер',
    rating: 4.7,
    materials: 'Красная глина, ангобная роспись, бирюзовая глазурь'
  }
];

export const INITIAL_PRODUCTS: CartItem[] = [
  {
    id: 'cat_1',
    title: "Кыргызский калпак",
    price: 4500,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=600&auto=format&fit=crop',
    description: 'Аутентичный войлочный головной убор. 100% шерсть мериноса, ручная вышивка.'
  }
];

export const RECOMMENDED_ITEMS: CartItem[] = [
  {
    id: 'recom_1',
    title: 'Традиционный войлочный кошелек',
    price: 850,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=300&auto=format&fit=crop',
    description: 'Натуральный прессованный войлок, орнамент вышитый шелком'
  },
  {
    id: 'recom_2',
    title: 'Дикий горный мед Ала-Тоо',
    price: 490,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=300&auto=format&fit=crop',
    description: 'Сбор весеннего разнотравья с высоты более 2500 метров'
  },
  {
    id: 'recom_3',
    title: 'Кожаный блокнот странника',
    price: 1650,
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1517842645767-c639042777db?q=80&w=300&auto=format&fit=crop',
    description: 'Обложка из телячьей кожи, крафтовая бумага без разметки'
  }
];

export const SAVED_ADDRESSES: Address[] = [
  {
    id: 'addr_default',
    fullName: 'Азамат Бакиров',
    addressLine: 'ул. Киевская 114, кв. 14',
    city: 'Бишкек',
    postalCode: '720000',
    country: 'Кыргызстан'
  }
];

export const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'nomad_express',
    name: 'Nomad Express',
    description: 'Премиальная доставка курьером. 1-2 рабочих дня.',
    price: 450
  },
  {
    id: 'silk_road',
    name: 'Standard Silk Road Logistics',
    description: 'Экономичная доставка в пункты выдачи. 5-7 рабочих дней.',
    price: 0
  }
];

export const PAYMENT_METHODS: PaymentMethod[] = [
  {
    id: 'card',
    name: 'Карта (Visa/MC)',
    iconName: 'CreditCard',
    description: 'Оплата банковской картой любого банка мира'
  },
  {
    id: 'coins',
    name: 'Nomad Coins',
    iconName: 'Coins',
    description: 'Бонусная программа лояльности Nomad Coins'
  },
  {
    id: 'wallet',
    name: 'Элсом / О!Деньги',
    iconName: 'Wallet',
    description: 'Оплата через популярные мобильные кошельки КР'
  }
];

export const TRACKING_ORDERS: Order[] = [
  {
    id: 'NM-88219',
    itemTitle: 'Шырдак ручной работы "Кочкор"',
    itemImage: 'https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=400&auto=format&fit=crop',
    date: '22 мая 2026 г.',
    status: 'In Transit',
    statusText: 'В ПУТИ',
    fromHub: 'Мастерская Нарын',
    toHub: 'Хаб Бишкек',
    daysRemaining: 3,
    totalPrice: 18500,
    trackingSteps: [
      {
        title: 'Заказ зарегистрирован',
        description: 'Мастерская кочевых ремесел в г. Кочкор подтвердила готовность шырдака.',
        date: '22 мая 2026, 10:30',
        status: 'completed'
      },
      {
        title: 'Экспертный контроль качества',
        description: 'Шедевр прошел проверку плотности сваливания и натуральности красителей.',
        date: '23 мая 2026, 14:15',
        status: 'completed'
      },
      {
        title: 'Упаковано для отправки',
        description: 'Шырдак бережно обработан кедровым экстрактом и помещен в крафтовый чехол.',
        date: '24 мая 2026, 09:00',
        status: 'completed'
      },
      {
        title: 'В пути к хабу консолидации',
        description: 'Транспортировка по маршруту Нарын -> Торугарт -> Боомское ущелье.',
        date: '25 мая 2026, 17:40',
        status: 'current'
      },
      {
        title: 'Доставка клиенту в Бишкеке',
        description: 'Передача в курьерскую службу Nomad Express для бесконтактной доставки.',
        date: 'Ожидается: 28 мая 2026',
        status: 'pending'
      }
    ]
  },
  {
    id: 'NM-88218',
    itemTitle: 'Керамический чайный сервиз "Ала-Тоо"',
    itemImage: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?q=80&w=400&auto=format&fit=crop',
    date: '21 мая 2026 г.',
    status: 'Processing',
    statusText: 'ОФОРМЛЕНИЕ',
    fromHub: 'Мастерская Риштан',
    toHub: 'Хаб Бишкек',
    daysRemaining: 5,
    totalPrice: 4200,
    trackingSteps: [
      {
        title: 'Заказ подтвержден',
        description: 'Платеж авторизован. Создана накладная реестра Шёлкового пути.',
        date: '21 мая 2026, 11:20',
        status: 'completed'
      },
      {
        title: 'Ручное глазурование под заказ',
        description: 'Гончар наносит финальный узор небесно-бирюзовой глазури перед повторным обжигом.',
        date: '22 мая 2026, 16:30',
        status: 'current'
      },
      {
        title: 'Транспортировка в региональный склад',
        description: 'Безопасное помещение хрупкого груза в пенополиуретановый кокон.',
        date: 'Ожидается',
        status: 'pending'
      }
    ]
  }
];
