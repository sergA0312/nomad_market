# shop/api/views.py
import json
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from drf_spectacular.utils import extend_schema,OpenApiParameter
from rest_framework.decorators import api_view
from rest_framework.response import Response
from ..models import Product, UserProfile, Order, CartItem
from ..serializers import ProductSerializer
import random
from ..models import Order, OrderItem
from decimal import Decimal


# 1. API получения товаров
@api_view(['GET'])
def product_list(request):
    # prefetch_related('variations') - делает работу БД очень быстрой!
    products = Product.objects.prefetch_related('variations').all().order_by('-created_at')
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


# 2. API Профиля пользователя
@csrf_exempt
def user_profile_api(request):
    # В реальном приложении используй request.user. Для демонстрации берем первый профиль
    profile = UserProfile.objects.first()
    if not profile:
        from django.contrib.auth.models import User
        user, _ = User.objects.get_or_create(username="Arsen", email="zykovserga907@gmail.com")
        profile, _ = UserProfile.objects.get_or_create(user=user)

    if request.method == 'GET':
        return JsonResponse({
            "name": profile.user.first_name or profile.user.username,
            "email": profile.user.email,
            "memberSince": profile.member_since,
            "nomadCoins": profile.nomad_coins,
            "ordersPlaced": profile.orders_placed,
            "avatarUrl": profile.avatar_url,
            "language": profile.language,
            "shippingAddress": profile.shipping_address or "",
            "paymentMethod": profile.payment_method or ""
        })

    elif request.method == 'PUT':
        try:
            data = json.loads(request.body)
            if "shippingAddress" in data:
                profile.shipping_address = data["shippingAddress"]
            if "paymentMethod" in data:
                profile.payment_method = data["paymentMethod"]
            if "name" in data:
                profile.user.first_name = data["name"]
                profile.user.save()
            profile.save()
            return JsonResponse({"success": True})
        except Exception as e:
            return JsonResponse({"success": False, "error": str(e)}, status=400)


# 3. Переключение языка в интерфейсе
@csrf_exempt
def change_language_api(request):
    if request.method == "PUT":
        try:
            data = json.loads(request.body)
            lang = data.get("language")
            if lang in ["en", "ru"]:
                profile = UserProfile.objects.first()
                profile.language = lang
                profile.save()
                return JsonResponse({"success": True, "language": lang})
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)
    return JsonResponse({"error": "Invalid request"}, status=400)


# 4. Мои заказы пользователя
def user_orders_api(request):
    profile = UserProfile.objects.first()
    orders = Order.objects.filter(user=profile.user).order_by('-date')
    orders_list = []
    for o in orders:
        orders_list.append({
            "id": o.order_id,
            "titleEn": o.title_en,
            "titleRu": o.title_ru,
            "statusEn": o.status_en,
            "statusRu": o.status_ru,
            "sourceEn": o.source_en,
            "sourceRu": o.source_ru,
            "etaEn": o.eta_en,
            "etaRu": o.eta_ru,
            "progress": o.progress,
            "priceKgs": float(o.price_kgs),
            "date": o.date.strftime("%Y-%m-%d")
        })
    return JsonResponse(orders_list, safe=False)


# 5. Интерактивная Корзина
@csrf_exempt
def cart_api(request):
    profile = UserProfile.objects.first()

    if request.method == 'GET':
        items = CartItem.objects.filter(user=profile.user)
        cart_data = []
        for item in items:
            cart_data.append({
                "id": str(item.id),
                "productId": str(item.product.id),
                "quantity": item.quantity,
                "product": {
                    "id": str(item.product.id),
                    "nameEn": item.product.name_en,
                    "nameRu": item.product.name_ru,
                    "priceKgs": float(item.product.price_kgs),
                    "imgUrl": item.product.img_url,
                    "tag": item.product.tag
                }
            })
        return JsonResponse(cart_data, safe=False)


@csrf_exempt
def cart_add_api(request):
    if request.method == 'POST':
        try:
            profile = UserProfile.objects.first()
            data = json.loads(request.body)
            product_id = data.get("productId")
            quantity = int(data.get("quantity", 1))

            product = Product.objects.get(id=product_id)
            item, created = CartItem.objects.get_or_create(user=profile.user, product=product)
            if not created:
                item.quantity += quantity
            else:
                item.quantity = quantity
            item.save()

            # Считаем общее число товаров для ответа
            total_count = sum(i.quantity for i in CartItem.objects.filter(user=profile.user))
            return JsonResponse({"success": True, "count": total_count})
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)


@csrf_exempt
def cart_update_api(request):
    if request.method == 'PUT':
        try:
            data = json.loads(request.body)
            item_id = data.get("id")
            quantity = int(data.get("quantity", 1))

            item = CartItem.objects.get(id=item_id)
            if quantity <= 0:
                item.delete()
            else:
                item.quantity = quantity
                item.save()
            return JsonResponse({"success": True})
        except Exception as e:
            return JsonResponse({"error": str(e)}, status=400)


@csrf_exempt
def create_order_api(request):
    if request.method == 'POST':
        try:
            data = json.loads(request.body)

            # --- ИСПРАВЛЕНИЕ ЗДЕСЬ ---
            # Пытаемся найти первый профиль. Если его нет — создаем автоматически!
            profile = UserProfile.objects.first()
            if not profile:
                from django.contrib.auth.models import User
                # Создаем тестового юзера, если БД совсем пустая
                user, _ = User.objects.get_or_create(username="ArsenTest", email="arsen@nomad.kg")
                profile, _ = UserProfile.objects.get_or_create(user=user)
            # -------------------------

            items = data.get('items', [])
            shipping_id = data.get('shippingMethod')

            # 1. Создаем уникальный номер заказа
            order_number = f"NM-{random.randint(100000, 999999)}"

            # 2. Создаем заказ в БД
            order = Order.objects.create(
                user=profile.user,  # Теперь profile точно существует!
                order_id=order_number,
                status="Processing",
                total_price_kgs=0
            )

            total_price = 0

            # 3. Перебираем товары
            for item in items:
                # В зависимости от того, как фронт прислал ID
                product_id = item.get('productId') or item.get('id')
                qty = item.get('quantity', 1)

                try:
                    product = Product.objects.get(id=product_id)
                except Product.DoesNotExist:
                    continue  # Пропускаем, если товар не найден

                price = product.price_kgs
                total_price += price * qty

                OrderItem.objects.create(
                    order=order,
                    product=product,
                    quantity=qty,
                    price_at_purchase=price
                )

            # 4. Доставка
            if shipping_id == 'nomad_express':  # Исправил ID на тот, что у вас на фронте
                total_price += 450

                # 5. НДС 12% (Используем Decimal для точной математики)
                tax = total_price * Decimal('0.12')
                final_total = total_price + tax

                # 6. Кэшбэк 5%
                earned_coins = int(final_total * Decimal('0.05'))

            order.total_price_kgs = final_total
            order.earned_coins = earned_coins
            order.save()

            profile.nomad_coins += earned_coins
            profile.orders_placed += 1
            profile.save()

            return JsonResponse({
                "success": True,
                "order_id": order.order_id,
                "earned_coins": earned_coins
            })

        except Exception as e:
            # Выводим точную ошибку в консоль сервера для удобства
            print(f"Checkout Error: {e}")
            return JsonResponse({"success": False, "error": str(e)}, status=400)
# === ДОБАВЛЯЕМ ДЕКОРАТОР ДЛЯ СВАГГЕРА ===
@extend_schema(
    summary="Получить список товаров",
    description="Возвращает массив товаров со всеми вариациями и цветами",
    responses={200: ProductSerializer(many=True)}
)
@api_view(['GET'])
def product_list(request):
    products = Product.objects.prefetch_related('variations').all().order_by('-created_at')
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)
