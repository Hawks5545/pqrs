# homepage/views.py
from django.shortcuts import render

def home(request):
    return render(request, 'homepage/home.html')

from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
from django.views.decorators.http import require_http_methods

# Vista segura con método GET
@require_http_methods(["GET"])
def api_home(request):
    return JsonResponse({
        "mensaje": "¡Hola desde Django!",
        "estado": "éxito",
        "datos": {
            "peticiones": 12,
            "quejas": 3,
            "reclamos": 5,
            "sugerencias": 8
        }
    })

# Vista para pruebas con POST (más adelante)
@csrf_exempt
@require_http_methods(["POST"])
def api_pqrs(request):
    # ⚠️ Solo para ejemplo. En producción usar serializers y validación.
    import json
    data = json.loads(request.body)
    return JsonResponse({
        "mensaje": "PQRS recibida",
        "recibida": data
    })