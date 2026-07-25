from abc import ABC, abstractmethod
class IEntradaSalidaMaterialService(ABC):
    @abstractmethod
    def registrar_historial(self, area_id, material_id):
        pass
    
    @abstractmethod
    def actualizar_historial(self, area_actual_id, area_siguiente_id, material_id):
        pass
