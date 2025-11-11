import os
import django

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'asopadel_barinas.settings')
django.setup()

from core.models import Torneo

campos = [field.name for field in Torneo._meta.fields]
print("Campos detectados en Torneo:", campos)