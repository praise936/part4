from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from refinery_api.views import RefineryProcessViewSet, ProductViewSet, SimulationDataView

router = DefaultRouter()
router.register(r'processes', RefineryProcessViewSet)
router.register(r'products', ProductViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include(router.urls)),
    path('api/simulation-data/', SimulationDataView.as_view(), name='simulation-data'),
]
