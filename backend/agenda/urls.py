from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CitaViewSet, ClienteViewSet

router = DefaultRouter()
router.register(r'citas', CitaViewSet)
router.register(r'clientes', ClienteViewSet)

urlpatterns = [
    path('', include(router.urls)),
]
