from .misc import db
from entities.area import Area

def seed_areas():
    if not Area.query.count() == 0: return
    areas = ["Almacén", "Habilitado", "Producción", "Pintado", "Despacho"]
    registros = [Area(nombre=area) for area in areas]
    db.session.add_all(registros)
    db.session.commit()