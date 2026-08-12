from .ialerta_material_inventario_service import IAlertaMaterialInventarioService
from repositories.alerta_material_inventario.ialerta_material_inventario_repository import IAlertaMaterialInventarioRepository

class AlertaMaterialInventarioService(IAlertaMaterialInventarioService):
    def __init__(self, alerta_material_inventario_repository: IAlertaMaterialInventarioRepository):
        self.alerta_material_inventario_repository = alerta_material_inventario_repository

    def obtener_alertas(self):
        return self.alerta_material_inventario_repository.get_all()

    def obtener_alertas_por_area_id(self, area_id):
        return self.alerta_material_inventario_repository.get_all_by_area_id(area_id)