from abc import ABC, abstractmethod
class IEntradaSalidaMaterialService(ABC):
    @abstractmethod
    def registrar_historial(self, area_id, material_id):
        pass
    
    @abstractmethod
    def actualizar_historial(self, empleado_id, material_id, estado):
        pass
