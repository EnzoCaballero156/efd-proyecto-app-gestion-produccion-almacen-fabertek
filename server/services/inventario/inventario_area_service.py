from .iinventario_area_service import IInventarioAreaService
from repositories.inventario.iinventario_area_repository import IInventarioAreaRepository

class InventarioAreaService(IInventarioAreaService):
    def __init__(self, inventario_area_repository: IInventarioAreaRepository):
        self.inventario_area_repository = inventario_area_repository

    def obtener_inventarios(self):
        return self.inventario_area_repository.get_all()

    def obtener_inventario_por_area(self, area_id):
        return self.inventario_area_repository.get_by_area_id(area_id)

    def obtener_registro_por_area_y_material(self, area_id, material_id):
        return self.inventario_area_repository.get_by_area_id_and_material_id(area_id, material_id)

    def registro_existe_por_area_y_material(self, area_id, material_id):
        return self.inventario_area_repository.get_by_area_id_and_material_id(area_id, material_id) is not None