from flask import Blueprint, request, jsonify

from repositories.inventario.inventario_area_repository import InventarioAreaRepository
from repositories.area.area_repository import AreaRepository

from services.area.area_service import AreaService
from services.inventario.inventario_area_service import InventarioAreaService

from flask_jwt_extended import jwt_required

inventario_area_repository = InventarioAreaRepository()
area_repository = AreaRepository()
area_service = AreaService(area_repository)
inventario_area_service = InventarioAreaService(inventario_area_repository)

inventario_bp = Blueprint('inventario_bp', __name__)

@inventario_bp.get('/')
def obtener_inventarios():
    inventarios = inventario_area_service.obtener_inventarios()
    return jsonify([{
        "area": registro.area.nombre,
        "material": registro.material.tipo,
        "estado": registro.estado,
        "cantidad": registro.cantidad
    } for registro in inventarios])

@inventario_bp.get('/area/<area_id>')
@jwt_required()
def obtener_inventario_por_area_id(area_id):
    if not area_id:
        return jsonify({"error", "No autorizado."}), 401
    inventario = inventario_area_service.obtener_inventario_por_area(area_id)

    return jsonify([{
        "id": registro.material.id,
        "tipoMaterial": registro.material.tipo,
        "estado": registro.estado,
        "cantidad": registro.cantidad
    } for registro in inventario])