from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager
from uuid import uuid4

db = SQLAlchemy()
bcrypt = Bcrypt()
jwt = JWTManager()

def get_uuid():
    return uuid4().hex