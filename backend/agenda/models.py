from django.db import models

class Cliente(models.Model):
    """
    Mock Client model for standalone development.
    In production, this should be replaced by a ForeignKey to the actual Client app.
    """
    nombre = models.CharField(max_length=255)
    telefono = models.CharField(max_length=20, blank=True)
    email = models.EmailField(blank=True)
    direccion = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return self.nombre

class Cita(models.Model):
    CATEGORIA_CHOICES = [
        ('REPARACION', 'Reparación'),
        ('PRESUPUESTO', 'Presupuesto'),
        ('COBRANZA', 'Cobranza'),
        ('MANTENIMIENTO', 'Mantenimiento'),
        ('OTROS', 'Otros'),
    ]

    PRIORIDAD_CHOICES = [
        (1, 'Alta'),
        (2, 'Media'),
        (3, 'Baja'),
    ]

    titulo = models.CharField(max_length=200, db_index=True)
    cliente = models.ForeignKey(Cliente, on_delete=models.CASCADE, related_name='citas', null=True, blank=True)
    direccion = models.CharField(max_length=255, blank=True)
    nota = models.TextField(blank=True, help_text="Puede contener JSON para checklists")
    fecha_hora = models.DateTimeField()
    categoria = models.CharField(max_length=20, choices=CATEGORIA_CHOICES, default='OTROS')
    prioridad = models.IntegerField(choices=PRIORIDAD_CHOICES, default=2)
    completada = models.BooleanField(default=False)
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.titulo} - {self.cliente}"
