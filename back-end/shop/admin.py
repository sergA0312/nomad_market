# shop/admin.py
from django.contrib import admin
from .models import UserProfile, Product, ProductVariation, CartItem, Order, OrderItem

# Это позволяет добавлять расцветки прямо внутри карточки Товара
class ProductVariationInline(admin.TabularInline):
    model = ProductVariation
    extra = 1 # Сколько пустых строк показывать по умолчанию

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name_ru', 'price_kgs', 'discount_percent', 'tag')
    search_fields = ('name_ru', 'name_en')
    list_filter = ('tag',)
    inlines = [ProductVariationInline] # Подключаем вариации внутрь товара

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product', 'variation', 'quantity', 'price_at_purchase')

@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = ('order_id', 'user', 'status', 'total_price_kgs', 'created_at')
    list_filter = ('status', 'created_at')
    search_fields = ('order_id', 'user__username')
    inlines = [OrderItemInline] # Показываем чек внутри заказа

# Регистрируем остальные модели
admin.site.register(UserProfile)
admin.site.register(CartItem)