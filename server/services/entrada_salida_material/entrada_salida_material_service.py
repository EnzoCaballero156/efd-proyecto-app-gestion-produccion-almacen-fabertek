from .ientrada_salida_material_service import IEntradaSalidaMaterialService

from repositories.entrada_salida_material.ientrada_salida_material_repository import IEntradaSalidaMaterialRepository
from repositories.area.iarea_repository import IAreaRepository
from repositories.material.imaterial_repository import IMaterialRepository

from entities.entrada_salida_material import EntradaSalidaMaterial

from utils.misc import db
from datetime import datetime, timezone

class EntradaSalidaMaterialService(IEntradaSalidaMaterialService):
    def __init__(self, 
                 entrada_salida_material_repository: IEntradaSalidaMaterialRepository,
                 area_repository: IAreaRepository,
                 material_repository: IMaterialRepository):
        self.entrada_salida_material_repository = entrada_salida_material_repository
        self.area_repository = area_repository
        self.material_repository = material_repository

    def obtener_historial_por_area_id(self, area_id):
        return self.entrada_salida_material_repository.get_by_area_id(area_id)

    def registrar_historial(self, area_id, material_id):
        try:
            area = self.area_repository.get_by_id(area_id)
            material = self.material_repository.get_by_id(material_id)
            registro_historial = EntradaSalidaMaterial(area=area, material=material)
            self.entrada_salida_material_repository.save(registro_historial)
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            return False
    
    def actualizar_historial(self, area_actual_id, area_siguiente_id, material_id):
        try:
            area_actual = self.area_repository.get_by_id(area_actual_id)
            area_siguiente = self.area_repository.get_by_id(area_siguiente_id)
            material = self.material_repository.get_by_id(material_id)
            
            historial_actual = self.entrada_salida_material_repository.get_by_area_id_and_material_id(area_actual.id, material.id)
            historial_actual.salida_material = datetime.now(timezone.utc).strftime("%d/%m/%Y %H:%M:%S")
            self.entrada_salida_material_repository.save(historial_actual)

            nuevo_historial = EntradaSalidaMaterial(area=area_siguiente, material=material)
            self.entrada_salida_material_repository.save(nuevo_historial)
            db.session.commit()
            return True
        except Exception as e:
            db.session.rollback()
            return False