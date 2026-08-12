from flask import Blueprint, request, jsonify

from repositories.alerta_material_inventario.alerta_material_inventario_repository import AlertaMaterialInventarioRepository
from services.alerta_material_inventario.alerta_material_inventario_service import AlertaMaterialInventarioService

alerta_material_inventario_repository = AlertaMaterialInventarioRepository()
alerta_material_inventario_service = AlertaMaterialInventarioService(alerta_material_inventario_repository)

alerta_bp = Blueprint("alerta_bp", __name__)

@alerta_bp.get('/')
def obtener_alertas():
    alertas = alerta_material_inventario_service.obtener_alertas()
    return jsonify([{
        "id": alerta.id,
        "area": alerta.area.nombre,
        "tipoMaterial": alerta.material.tipo,
        "detalles": alerta.detalles
    } for alerta in alertas])

@alerta_bp.get('/area/<area_id>')
def obtener_alertas_por_area_id(area_id):
    alertas = alerta_material_inventario_service.obtener_alertas_por_area_id(area_id)
    return jsonify([{
        "id": alerta.id,
        "area": alerta.area.nombre,
        "tipoMaterial": alerta.material.tipo,
        "detalles": alerta.detalles
    } for alerta in alertas])