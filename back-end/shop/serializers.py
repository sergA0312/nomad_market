# shop/serializers.py
from rest_framework import serializers
from .models import Product, ProductVariation

# 1. Сериализатор для расцветок
class ProductVariationSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariation
        fields = ['id', 'color_name_ru', 'color_name_en', 'color_hex', 'img_url']

# 2. Сериализатор для самого товара
class ProductSerializer(serializers.ModelSerializer):
    # Вкладываем расцветки внутрь товара
    variations = ProductVariationSerializer(many=True, read_only=True)

    class Meta:
        model = Product
        fields = [
            'id', 'name_en', 'name_ru', 'description_en', 'description_ru',
            'price_kgs', 'discount_percent', 'img_url', 'tag', 'variations'
        ]