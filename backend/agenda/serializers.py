from rest_framework import serializers
from .models import Cita, Cliente

class ClienteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Cliente
        fields = '__all__'

class CitaSerializer(serializers.ModelSerializer):
    cliente_detail = ClienteSerializer(source='cliente', read_only=True)

    class Meta:
        model = Cita
        fields = '__all__'
