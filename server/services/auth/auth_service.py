from .iauth_service import IAuthService
from repositories.empleado.iempleado_repository import IEmpleadoRepository
"servicio para autenticar usuarios"
class AuthService(IAuthService):
    def __init__(self, empleado_repository: IEmpleadoRepository):
        self.empleado_repository = empleado_repository
    "verificar si el usuario existe"
    def empleado_existe_por_username(self, username):
        return self.empleado_repository.exists_by_username(username)
    "cargar el inicio de sesion del usuario actual"
    def cargar_sesion_actual(self, id):
        data = self.empleado_repository.get_by_id(id)
        return data
    "verificar si es el usuario administrador"
    def es_admin(self, username, password):
        if username == "AdminFabertek" and password == "admin":
            return True
        return False
    "iniciar sesion"
    def iniciar_sesion(self, username):
        data = self.empleado_repository.get_by_username(username)
        return data
