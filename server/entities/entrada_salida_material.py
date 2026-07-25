from utils.misc import db
from datetime import datetime, timezone

class EntradaSalidaMaterial(db.Model):
    __tablename__ = "entrada_salida_material"

    id = db.Column(db.Integer, primary_key=True)

    area_id = db.Column(db.Integer, db.ForeignKey('areas.id'), nullable=False)
    material_id = db.Column(db.Integer, db.ForeignKey('materiales.id'), nullable=False)

    entrada_material = db.Column(db.Text, default=lambda: datetime.now(timezone.utc).strftime("%d/%m/%Y %H:%M:%S"))
    salida_material = db.Column(db.Text, default="")

    area = db.relationship("Area", back_populates="historial")
    material = db.relationship("Material", back_populates="historial")