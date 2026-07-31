import { useNavigate } from "react-router-dom"
import httpClient from "../httpClient"

const Navbar = () => {
    const navigate = useNavigate()
    const logOut = async () => {
        try {
            await httpClient.post('http://localhost:5000/api/auth/logout')
            window.location.href = '/'
        } catch (error) {
            console.log("No se pudo cerrar sesión.")
        }
    }

    return (
        <nav className="navbar">
            <h1>Fabertek</h1>
            <a href="/admin/dashboard">Dashboard</a>
            <button type="button">Áreas</button>
            <a href="/admin/usuarios">Usuarios</a>
            <a href="/admin/reportes">Reportes</a>
            <a href="/admin/alertas">Alertas</a>
            <a href="/admin/perfil">Perfil</a>
            <button onClick={logOut}>
                Cerrar sesión
            </button>
        </nav>
    )
}

export default Navbar