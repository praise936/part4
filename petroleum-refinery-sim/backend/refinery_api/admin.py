from django.contrib import admin
from .models import RefineryProcess, Product

@admin.register(RefineryProcess)
class RefineryProcessAdmin(admin.ModelAdmin):
    list_display = ('name', 'temperature', 'pressure', 'efficiency')
    list_filter = ('name',)

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'source_process', 'boiling_point', 'carbon_atoms')
    list_filter = ('source_process',)
