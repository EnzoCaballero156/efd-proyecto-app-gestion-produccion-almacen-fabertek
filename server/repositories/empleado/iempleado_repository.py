from ..base.irepository import IRepository
from abc import abstractmethod

class IEmpleadoRepository(IRepository):
    @abstractmethod
    def get_by_area_id(self, area_id):
        pass
    
    @abstractmethod
    def get_by_username(self, username):
        pass