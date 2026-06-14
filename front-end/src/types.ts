// src/types.ts (добавьте интерфейс для вариации)
export interface ProductVariation {
  id: number;
  color_name_ru: string;
  color_name_en: string;
  color_hex: string;
  img_url: string;
}

// Обновите интерфейс Product (с учетом того, что поля из БД приходят с нижним подчеркиванием)
export interface Product {
  id: string | number;
  name_en?: string;
  name_ru?: string;
  description_en?: string;
  description_ru?: string;
  price_kgs?: number;
  priceKgs?: number; // для обратной совместимости с моками
  img_url?: string;
  imgUrl?: string; // для обратной совместимости
  tag?: string;
  discount_percent?: number;
  variations?: ProductVariation[]; // Наш новый массив расцветок!
}