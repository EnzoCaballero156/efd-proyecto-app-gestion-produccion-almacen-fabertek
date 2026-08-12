from flask import send_from_directory
from flask_session import Session
from flask_cors import CORS
from utils.builder import AppBuilder
from utils.seed import seed_areas
from utils.misc import db, bcrypt, jwt
from config import ProductionConfig

from controllers.auth_controller import auth_bp
from controllers.gerente_controller import gerente_bp
from controllers.empleado_controller import empleado_bp
from controllers.material_controller import material_bp
from controllers.inventario_controller import inventario_bp
from controllers.historial_controller import historial_bp
from controllers.area_controller import area_bp
from controllers.alerta_controller import alerta_bp

from waitress import serve
import os

app = (
    AppBuilder()
        .create_app(file=__name__)
            .set_static_folder("../client/dist")
            .set_static_url_path("/")
        .configure(object=ProductionConfig)
        .register_bp(auth_bp, url_prefix='/api/auth')
        .register_bp(gerente_bp, url_prefix='/api/gerente')
        .register_bp(empleado_bp, url_prefix='/api/empleado')
        .register_bp(material_bp, url_prefix='/api/material')
        .register_bp(inventario_bp, url_prefix='/api/inventario')
        .register_bp(historial_bp, url_prefix='/api/historial')
        .register_bp(area_bp, url_prefix="/api/area")
        .register_bp(alerta_bp, url_prefix="/api/alerta")
        .build()
)

CORS(app, supports_credentials=True)
server_session = Session(app)
bcrypt.init_app(app)
db.init_app(app)
jwt.init_app(app)

# ruta pagina principal
@app.route("/")
def index():
    return send_from_directory(app.static_folder, "index.html")

@app.route("/<path:path>")
def soporte(path):
    # verificar si archivos fisicos existen en dist
    if os.path.exists(os.path.join(app.static_folder, path)):
        return send_from_directory(app.static_folder, path)
    return send_from_directory(app.static_folder, "index.html")


with app.app_context():
    db.create_all()
    seed_areas()

if __name__ == "__main__":
    serve(app, host='0.0.0.0', port=5000)