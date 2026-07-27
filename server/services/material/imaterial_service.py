from abc import ABC, abstractmethod

class IMaterialService(ABC):
    @abstractmethod
    def obtener_materiales(self):
        pass

    @abstractmethod
    def obtener_material_por_id(self, id):
        pass

    @abstractmethod
    def material_existe_por_id(self, id):
        pass
    
    @abstractmethod
    def registrar_material(self, area_id, tipo, cantidad, estado):
        pass

    @abstractmethod
    def enviar_material(self, area_actual_id, area_siguiente_id, material_id, cantidad):
        pass

    @abstractmethod
    def actualizar_estado_material(self, area_id, material_id, estado):
        pass