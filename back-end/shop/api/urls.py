# shop/api/urls.py
from django.urls import path
from . import views

urlpatterns = [
    # Каталог товаров
    path('products/', views.product_list, name='api-products'),

    # Работа с профилем пользователя
    path('user', views.user_profile_api, name='api-user'),
    path('user/language', views.change_language_api, name='api-user-language'),
    path('orders', views.user_orders_api, name='api-user-orders'),

    # Эндпоинты корзины
    path('cart', views.cart_api, name='api-cart'),
    path('cart/add', views.cart_add_api, name='api-cart-add'),
    path('cart/update', views.cart_update_api, name='api-cart-update'),
     # эндпоит отправки оплаты
    path('checkout/', views.create_order_api, name='api-checkout'),
]