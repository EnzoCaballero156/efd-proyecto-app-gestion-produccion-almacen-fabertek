from utils.misc import db, get_uuid

class AlertaMaterialInventario(db.Model):
    __tablename__ = "alertas"

    id = db.Column(db.String(32), primary_key=True, default=get_uuid)

    area_id = db.Column(db.String(32), db.ForeignKey("areas.id"), nullable=False)
    material_id = db.Column(db.String(32), db.ForeignKey("materiales.id"), nullable=False)
    detalles = db.Column(db.Text, nullable=False, default="No hay detalles.")

    area = db.relationship("Area", back_populates="alertas")
    material = db.relationship("Material", back_populates="alertas")
