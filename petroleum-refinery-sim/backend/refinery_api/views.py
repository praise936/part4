from rest_framework import viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from .models import RefineryProcess, Product
from .serializers import RefineryProcessSerializer, ProductSerializer
import json

class RefineryProcessViewSet(viewsets.ModelViewSet):
    queryset = RefineryProcess.objects.all()
    serializer_class = RefineryProcessSerializer

class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all()
    serializer_class = ProductSerializer

class SimulationDataView(APIView):
    def get(self, request):
        # Generate simulation data for the 3D visualization
        processes = RefineryProcess.objects.all()
        products = Product.objects.all()
        
        simulation_data = {
            "processes": RefineryProcessSerializer(processes, many=True).data,
            "products": ProductSerializer(products, many=True).data,
            "flowData": self.generate_flow_data(),
            "systemMetrics": self.generate_system_metrics()
        }
        
        return Response(simulation_data)
    
    def generate_flow_data(self):
        return [
            {"id": "crude_in", "from": "source", "to": "desalter", "flowRate": 100, "material": "Crude Oil"},
            {"id": "to_atmos", "from": "desalter", "to": "atmospheric", "flowRate": 98, "material": "Desalted Crude"},
            {"id": "to_vacuum", "from": "atmospheric", "to": "vacuum", "flowRate": 45, "material": "Atmospheric Residue"},
            {"id": "naphtha", "from": "atmospheric", "to": "reformer", "flowRate": 25, "material": "Naphtha"},
            {"id": "kerosene", "from": "atmospheric", "to": "treaters", "flowRate": 15, "material": "Kerosene"},
            {"id": "diesel", "from": "atmospheric", "to": "treaters", "flowRate": 20, "material": "Diesel"},
            {"id": "gas_oil", "from": "vacuum", "to": "fcc", "flowRate": 25, "material": "Gas Oil"},
            {"id": "residue", "from": "vacuum", "to": "coker", "flowRate": 15, "material": "Vacuum Residue"},
            {"id": "gasoline", "from": "fcc", "to": "blending", "flowRate": 18, "material": "FCC Gasoline"},
            {"id": "lpg", "from": "fcc", "to": "storage", "flowRate": 5, "material": "LPG"},
            {"id": "coke", "from": "coker", "to": "storage", "flowRate": 5, "material": "Petroleum Coke"},
            {"id": "gas_oil2", "from": "coker", "to": "fcc", "flowRate": 8, "material": "Coker Gas Oil"},
        ]
    
    def generate_system_metrics(self):
        return {
            "throughput": 100,
            "efficiency": 87.5,
            "energyConsumption": 345,
            "co2Emissions": 123,
            "operatingCost": 45.7
        }
