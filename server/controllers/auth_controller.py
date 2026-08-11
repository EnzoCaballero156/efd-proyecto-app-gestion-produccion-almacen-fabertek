from flask import Blueprint, request, jsonify
from repositories.empleado.empleado_repository import EmpleadoRepository
from services.empleado.empleado_service import EmpleadoService
from services.auth.auth_service import AuthService
from utils.misc import bcrypt
from flask_jwt_extended import jwt_required, get_jwt_identity, create_access_token

auth_bp = Blueprint('auth_bp', __name__)

empleado_repository = EmpleadoRepository()
empleado_service = EmpleadoService(empleado_repository)
auth_service = AuthService(empleado_repository)

@auth_bp.get('/@me')
@jwt_required()
def get_current_session():
    user_id = get_jwt_identity()

    if user_id == "admin":
        return jsonify({
            "id": "admin",
            "email": "admin@admin.xyz"
        })

    if user_id is None:
        return jsonify({"error": "No autorizado."}), 401
    
    if not empleado_service.empleado_existe_por_id(user_id):
        return jsonify({"error": "No autorizado."}), 401

    user = auth_service.cargar_sesion_actual(user_id)

    return jsonify({
        'id': user.id,
        'nombre': user.nombre,
        'apellido': user.apellido,
        'email': user.email,
        'area': {
            'id': user.detalle.area.id,
            'nombre': user.detalle.area.nombre
        }
    })

@auth_bp.post('/login')
def iniciar_sesion():
    email = request.json['email']
    password = request.json['password']

    print(email, password)

    if auth_service.es_admin(email, password):
        access_token = create_access_token(identity="admin")
        return jsonify({"token": access_token})

    if not empleado_service.empleado_existe_por_email(email):
        return jsonify({"error": "No autorizado."}), 401

    usuario = auth_service.iniciar_sesion(email)

    if not bcrypt.check_password_hash(usuario.password, password):
        return jsonify({"error": "No autorizado."}), 401

    access_token = create_access_token(identity=str(usuario.id))

    return jsonify({"token": access_token})