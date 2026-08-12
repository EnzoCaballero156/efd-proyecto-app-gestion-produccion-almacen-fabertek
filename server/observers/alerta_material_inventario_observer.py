from .observer import Observer
from repositories.alerta_material_inventario.alerta_material_inventario_repository import AlertaMaterialInventarioRepository
from entities.alerta_material_inventario import AlertaMaterialInventario

class AlertaMaterialInventarioObserver(Observer):
    def __init__(self, alerta_material_inventario_repository: AlertaMaterialInventarioRepository):
        self.alerta_material_inventario_repository = alerta_material_inventario_repository

    def update(self, data: dict):
        if data["estado"] != "En alerta": 
            alerta = self.alerta_material_inventario_repository.get_by_area_id_and_material_id(data["area_id"], data["material_id"])
            self.alerta_material_inventario_repository.delete(alerta)
            return
        
        nuevo_informe = AlertaMaterialInventario(area_id=data["area_id"], material_id=data["material_id"], detalles=data["detalles"])
        self.alerta_material_inventario_repository.save(nuevo_informe)