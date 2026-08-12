import { useNavigate } from "react-router-dom"
import httpClient from "../httpClient"
import { useEffect, useState } from "react"
import { FaCog, FaHome, FaBoxes, FaUsers, FaUser, FaSignOutAlt, FaBell } from 'react-icons/fa'
import './styles/Navbar.css'

const Navbar = () => {
    const navigate = useNavigate()
    const [areas, setAreas] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                console.log("no pasa todavía")
                const response = await httpClient.get("/api/area/")
                console.log("pasooo")
                console.log(response.data)
                setAreas(response.data)
            } catch (error) {
                console.log(error)
            }
        }
        fetchData()
    }, [])

    const logOut = () => {
        try {
            localStorage.removeItem("token")
            window.location.href = '/'
        } catch (error) {
            console.log("No se pudo cerrar sesión.")
        }
    }

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <FaCog className="brand-icon" />
                <h2>METALMECÁNICA</h2>
            </div>
            <nav className="sidebar-nav">
                <ul>
                <li>
                    <a href="/admin/dashboard" className="nav-item active">
                    <FaHome className="nav-icon" />
                    <span>Dashboard</span>
                    </a>
                </li>

                <li className="nav-group">
                    <div className="nav-item">
                    <FaBoxes className="nav-icon" />
                    <span>Áreas</span>
                    </div>
                    {areas && areas.length > 0 && (
                    <ul className="sub-menu">
                        {areas.map((area) => (
                        <li key={area.id}>
                            <a href={`/admin/area/${area.id}`}>{area.nombre}</a>
                        </li>
                        ))}
                    </ul>
                    )}
                </li>

                <li>
                    <a href="/admin/usuarios" className="nav-item">
                    <FaUsers className="nav-icon" />
                    <span>Usuarios</span>
                    </a>
                </li>

                <li>
                    <a href="/admin/perfil" className="nav-item">
                    <FaUser className="nav-icon" />
                    <span>Perfil</span>
                    </a>
                </li>
                <li>
                    <a href="/admin/alertas" className="nav-item">
                    <FaBell className="nav-icon" />
                    <span>Alertas</span>
                    </a>
                </li>
                </ul>
            </nav>

            <div className="sidebar-footer">
                <button onClick={logOut} className="btn-logout">
                <FaSignOutAlt className="nav-icon" />
                <span>Cerrar sesión</span>
                </button>
            </div>
        </aside>
    )
}

export default Navbar