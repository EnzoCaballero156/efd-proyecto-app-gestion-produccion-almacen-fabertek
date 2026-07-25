from ..base.irepository import IRepository
from abc import abstractmethod

class IMaterialRepository(IRepository):
    @abstractmethod
    def get_by_tipo(self, tipo):
        pass