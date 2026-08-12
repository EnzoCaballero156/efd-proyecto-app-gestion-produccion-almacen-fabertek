from flask import Blueprint, request, jsonify

from repositories.empleado.empleado_repository import EmpleadoRepository
from repositories.area.area_repository import AreaRepository

from services.gerente.gerente_service import GerenteService
from services.empleado.empleado_service import EmpleadoService

from utils.misc import bcrypt
from flask_jwt_extended import jwt_required, get_jwt_identity

gerente_bp = Blueprint('gerente_bp', __name__)

empleado_repository = EmpleadoRepository()
area_repository = AreaRepository()
gerente_service = GerenteService(empleado_repository, area_repository)
empleado_service = EmpleadoService(empleado_repository)

@gerente_bp.post('/registrar-empleado')
@jwt_required()
def registrar_empleado():
    nombre = request.json['nombre']
    apellido = request.json['apellido']
    username = request.json['username']
    password = request.json['password']
    area = request.json['area']

    if not nombre or not apellido or not username or not password or not area:
        return jsonify({"error": "No autorizado."}), 401
    
    if empleado_service.empleado_existe_por_username(username):
        return jsonify({"error": "El nombre de usuario ya está en uso."}), 401
    
    hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
    nuevo_empleado = gerente_service.registrar_empleado(nombre, apellido, username, hashed_password, area)

    return jsonify({
        'id': nuevo_empleado.id,
        'nombre': nuevo_empleado.nombre,
        'apellido': nuevo_empleado.apellido,
        'username': nuevo_empleado.username,
        'password': nuevo_empleado.password,
        'area': {
            'id': nuevo_empleado.detalle.area.id,
            'nombre': nuevo_empleado.detalle.area.nombre
        }
    }) 

@gerente_bp.put('/empleado/editar/<id>')
@jwt_required()
def editar_empleado_por_id(id):
    try:
        if not empleado_service.empleado_existe_por_id(id):
            return jsonify({"error": "Empleado no existe."}), 404
        
        empleado = empleado_service.obtener_empleado_por_id(id)
        nombre = request.json['nombre'] or empleado.nombre
        apellido = request.json['apellido'] or empleado.apellido
        password = request.json['password']

        if not password:
            empleado_editado = gerente_service.editar_empleado_por_id(id, nombre, apellido, empleado.password)
        else:
            new_hashed_password = bcrypt.generate_password_hash(password).decode('utf-8')
            empleado_editado = gerente_service.editar_empleado_por_id(id, nombre, apellido, new_hashed_password)

        return jsonify({
            'id': empleado_editado.id,
            'nombre': empleado_editado.nombre,
            'apellido': empleado_editado.apellido,
            'username': empleado_editado.username,
            'password': empleado_editado.password,
            'area': {
                'id': empleado_editado.detalle.area.id,
                'nombre': empleado_editado.detalle.area.nombre
            }
        })
    except Exception as e:
        print(e)

@gerente_bp.delete('/empleado/eliminar/<id>')
@jwt_required()
def eliminar_empleado_por_id(id):
    print(id)
    if not empleado_service.empleado_existe_por_id(id):
        return jsonify({"error": "Empleado no existe."}), 404
    
    gerente_service.eliminar_empleado_por_id(id)

    return jsonify({"mensaje": "Usuario eliminado."}), 200