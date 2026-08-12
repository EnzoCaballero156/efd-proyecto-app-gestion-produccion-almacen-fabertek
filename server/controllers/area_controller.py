from flask import Blueprint, request, jsonify

from repositories.area.area_repository import AreaRepository
from services.area.area_service import AreaService

area_repository = AreaRepository()
area_service = AreaService(area_repository)

area_bp = Blueprint("area_bp", __name__)

@area_bp.get("/")
def obtener_areas():
    areas = area_service.obtener_areas()
    return jsonify([{
        "id": area.id,
        "nombre": area.nombre
    } for area in areas])
    
@area_bp.get("/<id>")
def obtener_area_por_id(id):
    area = area_service.obtener_area_por_id(id)
    return jsonify({
        "id": area.id,
        "nombre": area.nombre
    })