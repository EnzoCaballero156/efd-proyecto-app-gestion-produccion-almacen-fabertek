import { Outlet } from "react-router-dom"
import { useSession } from "../context/SessionContext"
import { FaSignOutAlt, FaUserCircle } from "react-icons/fa"
import "./styles/UserLayout.css"

const UserLayout = () => {
  const { user } = useSession()

  const logOut = async () => {
    try {
      localStorage.removeItem("token")
      window.location.href = '/'
    } catch (error) {
      console.log("No se pudo cerrar sesión.")
    }
  }

  return (
    <div className="user-layout">
      {/* Navbar Superior del Empleado */}
      <header className="user-navbar">
        <div className="user-brand">
          <span className="brand-dot"></span>
          <h1>Área de {user?.area?.nombre || "Cargando..."}</h1>
        </div>

        <div className="user-profile-menu">
          <div className="user-info">
            <FaUserCircle className="user-icon" />
            <span>{user?.nombre || "Empleado"}</span>
          </div>
          <button onClick={logOut} className="btn-logout">
            <FaSignOutAlt />
            <span>Cerrar sesión</span>
          </button>
        </div>
      </header>

      {/* Contenido Principal (MainPage) */}
      <main className="user-layout-content">
        <Outlet />
      </main>
    </div>
  )
}

export default UserLayout