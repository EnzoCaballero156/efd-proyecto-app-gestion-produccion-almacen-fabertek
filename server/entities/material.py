from utils.misc import db

class Material(db.Model):
    __tablename__ = "materiales"

    id = db.Column(db.Integer, primary_key=True)
    tipo = db.Column(db.String(150))

    inventarios = db.relationship("InventarioArea", back_populates="material", cascade="all, delete-orphan")
    historial = db.relationship("EntradaSalidaMaterial", back_populates="material", cascade="all, delete-orphan")