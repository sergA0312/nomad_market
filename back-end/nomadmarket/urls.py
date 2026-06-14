# nomadmarket/urls.py
from django.contrib import admin
from django.urls import path, include
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('shop.api.urls')), # Подключаем все API пути
# Пути для Swagger
    path('api/schema/', SpectacularAPIView.as_view(), name='schema'),
    # Это сам интерфейс (UI) Swagger
    path('api/docs/', SpectacularSwaggerView.as_view(url_name='schema'), name='swagger-ui')
]