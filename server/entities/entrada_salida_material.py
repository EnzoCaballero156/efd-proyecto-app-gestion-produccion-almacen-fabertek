from utils.misc import db, get_uuid
from datetime import datetime, timezone
from zoneinfo import ZoneInfo

class EntradaSalidaMaterial(db.Model):
    __tablename__ = "entrada_salida_material"

    id = db.Column(db.String(32), primary_key=True, default=get_uuid)

    area_id = db.Column(db.String(32), db.ForeignKey('areas.id'), nullable=False)
    material_id = db.Column(db.String(32), db.ForeignKey('materiales.id'), nullable=False)

    entrada_material = db.Column(db.Text, default=lambda: datetime.now(ZoneInfo("America/Lima")).strftime("%d/%m/%Y %H:%M:%S"))
    salida_material = db.Column(db.Text, default="")

    area = db.relationship("Area", back_populates="historial")
    material = db.relationship("Material", back_populates="historial")