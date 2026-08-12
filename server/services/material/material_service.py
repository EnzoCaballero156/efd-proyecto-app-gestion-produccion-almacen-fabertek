from .imaterial_service import IMaterialService
from observers.observable import Observable

from repositories.material.imaterial_repository import IMaterialRepository
from repositories.inventario.iinventario_area_repository import IInventarioAreaRepository
from repositories.area.iarea_repository import IAreaRepository

from entities.material import Material
from entities.inventario_area import InventarioArea

from utils.misc import db

class MaterialService(IMaterialService, Observable):
    def __init__(
            self, material_repository: IMaterialRepository, 
            inventario_area_repository: IInventarioAreaRepository,
            area_repository: IAreaRepository
            ):
        super().__init__()
        self.material_repository = material_repository
        self.inventario_area_repository = inventario_area_repository
        self.area_repository = area_repository

    def obtener_materiales(self):
        return self.material_repository.get_all()

    def obtener_material_por_id(self, id):
        return self.material_repository.get_by_id(id)

    def material_existe_por_id(self, id):
        return self.material_repository.get_by_id(id) is not None

    def registrar_material(self, area_id, tipo, cantidad, estado):
        try:
            nuevo_material = Material(tipo=tipo)
            self.material_repository.save(nuevo_material)
            area = self.area_repository.get_by_id(area_id)
            registro_inventario = InventarioArea(area=area, estado=estado, cantidad=cantidad, material=nuevo_material)
            self.inventario_area_repository.save(registro_inventario)
            db.session.commit()
            return nuevo_material
        except Exception as e:
            db.session.rollback()
            return None

    def enviar_material(self, area_actual_id, area_siguiente_id, material_id, cantidad):
        try:
            material_a_enviar = self.material_repository.get_by_id(material_id)
            area_actual = self.area_repository.get_by_id(area_actual_id)
            area_siguiente = self.area_repository.get_by_id(area_siguiente_id)
            inventario_actual = self.inventario_area_repository.get_by_area_id_and_material_id(area_actual.id, material_a_enviar.id)
            inventario_siguiente = self.inventario_area_repository.get_by_area_id_and_material_id(area_siguiente.id, material_a_enviar.id)

            print(area_actual.nombre)
            print(area_siguiente.nombre)
            if inventario_actual.cantidad < cantidad: 
                return None
            
            if not inventario_siguiente:
                inventario_siguiente = InventarioArea(area=area_siguiente, estado=inventario_actual.estado, material=material_a_enviar, cantidad=0)
                self.inventario_area_repository.save(inventario_siguiente)

            inventario_actual.cantidad -= cantidad
            inventario_siguiente.cantidad += cantidad
            self.inventario_area_repository.save(inventario_actual)
            self.inventario_area_repository.save(inventario_siguiente)

            db.session.commit()
            return inventario_actual
        except Exception as e:
            db.session.rollback()
            print(f"falló: {e}")
            return None

    def actualizar_estado_material(self, area_id, material_id, estado, detalles):
        try:
            inventario = self.inventario_area_repository.get_by_area_id_and_material_id(area_id, material_id)
            inventario.estado = estado
            self.inventario_area_repository.save(inventario)
            db.session.commit()
            self.notify({
                "area_id": area_id,
                "material_id": material_id,
                "estado": estado,
                "detalles": detalles
            })
            return inventario
        except Exception as e:
            db.session.rollback()
            return None