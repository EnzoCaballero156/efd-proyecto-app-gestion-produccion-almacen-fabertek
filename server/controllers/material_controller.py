from flask import Blueprint, request, jsonify

from repositories.material.material_repository import MaterialRepository
from repositories.entrada_salida_material.entrada_salida_material_repository import EntradaSalidaMaterialRepository
from repositories.inventario.inventario_area_repository import InventarioAreaRepository
from repositories.area.area_repository import AreaRepository
from repositories.alerta_material_inventario.alerta_material_inventario_repository import AlertaMaterialInventarioRepository

from services.material.material_service import MaterialService
from services.entrada_salida_material.entrada_salida_material_service import EntradaSalidaMaterialService
from services.area.area_service import AreaService
from services.inventario.inventario_area_service import InventarioAreaService

from observers.alerta_material_inventario_observer import AlertaMaterialInventarioObserver

from flask_jwt_extended import jwt_required

material_bp = Blueprint('material_bp', __name__)

material_repository = MaterialRepository()
entrada_salida_material_repository = EntradaSalidaMaterialRepository()
inventario_area_repository = InventarioAreaRepository()
area_repository = AreaRepository()

material_service = MaterialService(material_repository, inventario_area_repository, area_repository)

alerta_material_inventario_repository = AlertaMaterialInventarioRepository()
alerta_material_inventario_observer = AlertaMaterialInventarioObserver(alerta_material_inventario_repository)

material_service.subscribe(alerta_material_inventario_observer)

entrada_salida_material_service = EntradaSalidaMaterialService(
    entrada_salida_material_repository, area_repository, material_repository
)
area_service = AreaService(area_repository)
inventario_area_service = InventarioAreaService(inventario_area_repository)

@material_bp.get('/')
def obtener_materiales():
    materiales = material_service.obtener_materiales()

    return jsonify([{
        "id": material.id,
        "tipo": material.tipo
    } for material in materiales])

@material_bp.post('/registrar')
@jwt_required()
def registrar_material():
    data = request.get_json()
    area_id = data.get('areaID')
    tipo_material = data.get('tipoMaterial')
    cantidad = data.get('cantidad')
    estado = data.get('estado')
    
    if not area_id or not tipo_material or not cantidad or not estado:
        return jsonify({"error": "No autorizado."}), 401
    
    if not area_service.area_existe_por_id(area_id):
        return jsonify({"error": "Area no existe."}), 404

    nuevo_material = material_service.registrar_material(area_id, tipo_material, cantidad, estado)

    if not nuevo_material:
        return jsonify({"error": "No se pudo realizar la operación."}), 401
    
    entrada_salida_material_service.registrar_historial(area_id, nuevo_material.id)

    return jsonify({
        "id": nuevo_material.id,
        "tipoMaterial": nuevo_material.tipo,
        "cantidad": cantidad,
        "estado": estado
    })

@material_bp.post('/enviar/siguiente-proceso')
@jwt_required()
def enviar_material():
    data = request.get_json()
    area_actual_id = data.get('areaActualID')
    material_id = data.get('materialID')
    cantidad = int(data.get('cantidad'))

    if not area_actual_id or not material_id or not cantidad:
        return jsonify({"error": "No autorizado."}), 401

    if not area_service.area_existe_por_id(area_actual_id):
        return jsonify({"error": "Área no encontrada."}), 404

    if not material_service.material_existe_por_id(material_id):
        return jsonify({"error": "Material no encontrado."}), 404
    
    area_actual = area_service.obtener_area_por_id(area_actual_id)

    destinos = {
        "Almacén": "Habilitado",
        "Habilitado": "Producción",
        "Producción": "Pintado",
        "Pintado": "Despacho"
    }

    area_destino = area_service.obtener_area_por_nombre(destinos[area_actual.nombre])
    inventario_actual = material_service.enviar_material(area_actual_id, area_destino.id, material_id, cantidad)

    print(inventario_actual)
    if not inventario_actual:
        return jsonify({"error": "No se pudo realizar la operación."}), 401

    print(area_actual_id, area_destino.id, material_id)
    entrada_salida_material_service.actualizar_historial(area_actual_id, area_destino.id, material_id)

    return jsonify({
        "tipoMaterial": inventario_actual.material.tipo,
        "estadoActual": inventario_actual.estado,
        "cantidadActual": inventario_actual.cantidad,
    })

@material_bp.put('/actualizar-estado/<material_id>')
@jwt_required()
def actualizar_estado_material(material_id):
    data = request.get_json()
    area_id = data.get("areaID")
    estado = data.get("estado")
    detalles = data.get("detalles")

    if not area_id or not material_id or not estado:
        return jsonify({"error": "No autorizado."}), 401

    if not inventario_area_service.registro_existe_por_area_y_material(area_id, material_id):
        return jsonify({"error": "No se puede realizar la operación."})

    inventario_actualizado = material_service.actualizar_estado_material(area_id, material_id, estado, detalles)

    return jsonify({
        "nuevoEstado": inventario_actualizado.estado
    })