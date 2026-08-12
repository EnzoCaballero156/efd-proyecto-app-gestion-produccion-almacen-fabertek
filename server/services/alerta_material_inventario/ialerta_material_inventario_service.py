from abc import ABC, abstractmethod

class IAlertaMaterialInventarioService(ABC):
    @abstractmethod
    def obtener_alertas(self):
        pass

    @abstractmethod
    def obtener_alertas_por_area_id(self, area_id):
        pass