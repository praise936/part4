from rest_framework import serializers
from .models import RefineryProcess, Product

class RefineryProcessSerializer(serializers.ModelSerializer):
    class Meta:
        model = RefineryProcess
        fields = '__all__'

class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'
