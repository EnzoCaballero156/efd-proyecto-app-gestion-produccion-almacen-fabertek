from .iempleado_repository import IEmpleadoRepository
from entities.empleado import Empleado, EmpleadoDetalle
from utils.misc import db

class EmpleadoRepository(IEmpleadoRepository):
    def get_all(self):
        return Empleado.query.all()

    def get_by_id(self, id):
        return Empleado.query.filter_by(id=id).first()

    def get_by_area_id(self, area_id):
        data = EmpleadoDetalle.query.filter_by(area_id=area_id).first()
        return data.empleado if data else None

    def get_by_username(self, username):
        return Empleado.query.filter_by(username=username).first()

    def delete(self, data):
        db.session.delete(data)
        return True

    def save(self, data):
        db.session.add(data)
        return data