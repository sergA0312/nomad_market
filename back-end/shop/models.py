# shop/models.py
from django.db import models
from django.contrib.auth.models import User


class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='nomad_profile')
    language = models.CharField(max_length=2, default='ru', choices=[('en', 'English'), ('ru', 'Русский')])
    shipping_address = models.TextField(blank=True, null=True)
    payment_method = models.CharField(max_length=100, blank=True, null=True)
    nomad_coins = models.IntegerField(default=2450)
    member_since = models.CharField(max_length=4, default="2024")
    orders_placed = models.IntegerField(default=0)
    avatar_url = models.URLField(max_length=500, blank=True, null=True)

    def __str__(self):
        return f"Профиль: {self.user.username}"


class Product(models.Model):
    name_en = models.CharField(max_length=255, verbose_name="Название (EN)")
    name_ru = models.CharField(max_length=255, verbose_name="Название (RU)")
    description_en = models.TextField(blank=True, null=True, verbose_name="Описание (EN)")
    description_ru = models.TextField(blank=True, null=True, verbose_name="Описание (RU)")
    price_kgs = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, verbose_name="Цена в KGS")
    discount_percent = models.IntegerField(default=0, verbose_name="Скидка %")

    # Это будет главное/дефолтное фото
    img_url = models.URLField(max_length=500, blank=True, null=True, verbose_name="Главное фото (URL)")

    tag = models.CharField(
        max_length=50, blank=True, null=True,
        choices=[('NEW', 'NEW'), ('POPULAR', 'POPULAR')], default='', verbose_name="Метка"
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name_ru

    class Meta:
        verbose_name = "Товар"
        verbose_name_plural = "Товары"


# НОВАЯ ТАБЛИЦА: ВАРИАЦИИ ТОВАРОВ (для расцветок кроссовок и т.д.)
class ProductVariation(models.Model):
    product = models.ForeignKey(Product, related_name='variations', on_delete=models.CASCADE)
    color_name_ru = models.CharField(max_length=50, verbose_name="Название цвета (RU)")
    color_name_en = models.CharField(max_length=50, verbose_name="Название цвета (EN)")
    color_hex = models.CharField(max_length=7, help_text="Например: #FF0000", verbose_name="HEX код цвета")
    img_url = models.URLField(max_length=500, verbose_name="Фото этой расцветки (URL)")

    def __str__(self):
        return f"{self.product.name_ru} - {self.color_name_ru}"


class CartItem(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='cart_items')
    product = models.ForeignKey(Product, on_delete=models.CASCADE)
    variation = models.ForeignKey(ProductVariation, null=True, blank=True,
                                  on_delete=models.SET_NULL)  # Какой именно цвет в корзине
    quantity = models.PositiveIntegerField(default=1)

    def __str__(self):
        return f"{self.user.username} - {self.product.name_ru} ({self.quantity})"


class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    order_id = models.CharField(max_length=50, unique=True, verbose_name="Номер заказа")
    status = models.CharField(
        max_length=50,
        choices=[('Processing', 'В обработке'), ('In Transit', 'В пути'), ('Delivered', 'Доставлен')],
        default="Processing"
    )
    total_price_kgs = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)
    earned_coins = models.IntegerField(default=0, verbose_name="Начислено коинов")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"Заказ {self.order_id} от {self.user.username}"


# НОВАЯ ТАБЛИЦА: ТОВАРЫ В ЗАКАЗЕ (Чек)
class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Product, on_delete=models.SET_NULL, null=True)
    variation = models.ForeignKey(ProductVariation, on_delete=models.SET_NULL, null=True, blank=True)
    quantity = models.PositiveIntegerField(default=1)
    price_at_purchase = models.DecimalField(max_digits=10, decimal_places=2)  # Цена фикс. на момент покупки

    def __str__(self):
        return f"{self.quantity}x {self.product.name_ru} в заказе {self.order.order_id}"