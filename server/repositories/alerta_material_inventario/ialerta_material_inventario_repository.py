from abc import abstractmethod
from ..base.irepository import IRepository

class IAlertaMaterialInventarioRepository(IRepository):
    @abstractmethod
    def get_all_by_area_id(self, area_id):
        pass

    @abstractmethod
    def get_by_area_id_and_material_id(self, area_id, material_id):
        pass