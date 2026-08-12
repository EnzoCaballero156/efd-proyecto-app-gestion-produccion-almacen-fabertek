from flask import Blueprint, jsonify

from repositories.empleado.empleado_repository import EmpleadoRepository
from services.empleado.empleado_service import EmpleadoService

empleado_bp = Blueprint('empleado_bp', __name__)

empleado_repository = EmpleadoRepository()
empleado_service = EmpleadoService(empleado_repository)

@empleado_bp.get('/')
def obtener_empleados():
    empleados = empleado_service.obtener_empleados()
    return jsonify([{
        "id": empleado.id,
        "nombre": empleado.nombre,
        "apellido": empleado.apellido,
        "username": empleado.username,
        "password": empleado.password,
        'area': {
            'id': empleado.detalle.area.id,
            'nombre': empleado.detalle.area.nombre
        }
    } for empleado in empleados])

@empleado_bp.get('/id/<id>')
def obtener_empleado_por_id(id):
    if not empleado_service.empleado_existe_por_id(id):
        return jsonify({"error": "Empleado no existe."}), 404
    
    empleado = empleado_service.obtener_empleado_por_id(id)
    
    return jsonify({
        'id': empleado.id,
        'nombre': empleado.nombre,
        'apellido': empleado.apellido,
        'username': empleado.username,
        'password': empleado.password,
        'area': {
            'id': empleado.detalle.area.id,
            'nombre': empleado.detalle.area.nombre
        }
    })

@empleado_bp.get('/area/<area_id>')
def obtener_empleado_por_area_id(area_id):
    if not empleado_service.empleado_existe_por_area_id(area_id):
        return jsonify({"error": "Empleado no existe."}), 404

    empleado = empleado_service.obtener_empleado_por_area_id(area_id)
    
    return jsonify({
        'id': empleado.id,
        'nombre': empleado.nombre,
        'apellido': empleado.apellido,
        'username': empleado.username,
        'password': empleado.password,
        'area': {
            'id': empleado.detalle.area.id,
            'nombre': empleado.detalle.area.nombre
        }
    })