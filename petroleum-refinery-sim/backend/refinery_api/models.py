from django.db import models

class RefineryProcess(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    temperature = models.IntegerField(help_text="Temperature in degrees C")
    pressure = models.FloatField(help_text="Pressure in atm")
    input_material = models.CharField(max_length=100)
    output_materials = models.TextField()
    efficiency = models.FloatField(help_text="Process efficiency %")
    diagram_position = models.JSONField(default=dict, help_text="3D position in simulation")

    def __str__(self):
        return self.name

class Product(models.Model):
    name = models.CharField(max_length=100)
    description = models.TextField()
    source_process = models.CharField(max_length=100)
    density = models.FloatField(help_text="kg/m3")
    boiling_point = models.IntegerField(help_text="Boiling point in degrees C")
    carbon_atoms = models.IntegerField(help_text="Typical number of carbon atoms")
    uses = models.TextField()
    color = models.CharField(max_length=20, default="#3366cc")

    def __str__(self):
        return self.name
