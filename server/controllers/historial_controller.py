from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required

from repositories.entrada_salida_material.entrada_salida_material_repository import EntradaSalidaMaterialRepository
from repositories.area.area_repository import AreaRepository
from repositories.material.material_repository import MaterialRepository
from services.entrada_salida_material.entrada_salida_material_service import EntradaSalidaMaterialService

entrada_salida_material_repository = EntradaSalidaMaterialRepository()
area_repository = AreaRepository()
material_repository = MaterialRepository()

entrada_salida_material_service = EntradaSalidaMaterialService(
    entrada_salida_material_repository, 
    area_repository, 
    material_repository
)

historial_bp = Blueprint("historial_bp", __name__)

@historial_bp.get('/area/<area_id>')
@jwt_required()
def obtener_historial_por_area(area_id):
    historial = entrada_salida_material_service.obtener_historial_por_area_id(area_id)
    return jsonify([{
        "tipoMaterial": item.material.tipo,
        "entrada": item.entrada_material,
        "salida": item.salida_material
    } for item in historial])