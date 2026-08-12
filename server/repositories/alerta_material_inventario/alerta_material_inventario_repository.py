from .ialerta_material_inventario_repository import IAlertaMaterialInventarioRepository
from entities.alerta_material_inventario import AlertaMaterialInventario
from utils.misc import db

class AlertaMaterialInventarioRepository(IAlertaMaterialInventarioRepository):
    def get_all(self):
        return AlertaMaterialInventario.query.all()

    def get_all_by_area_id(self, area_id):
        return AlertaMaterialInventario.query.filter_by(area_id=area_id).all()

    def get_by_id(self, id):
        return AlertaMaterialInventario.query.filter_by(id=id).first()

    def get_by_area_id_and_material_id(self, area_id, material_id):
        return AlertaMaterialInventario.query.filter_by(area_id=area_id, material_id=material_id).first()

    def save(self, data):
        db.session.add(data)
        db.session.commit()
        return data

    def delete(self, data):
        db.session.delete(data)
        db.session.commit()
        return True