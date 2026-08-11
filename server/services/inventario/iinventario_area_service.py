from abc import ABC, abstractmethod

class IInventarioAreaService(ABC):
    @abstractmethod
    def obtener_inventarios(self):
        pass

    @abstractmethod
    def obtener_inventario_por_area(self, area_id):
        pass

    @abstractmethod
    def obtener_registro_por_area_y_material(self, area_id, material_id):
        pass

    @abstractmethod
    def registro_existe_por_area_y_material(self, area_id, material_id):
        pass