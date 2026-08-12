import { useNavigate } from "react-router-dom"
import httpClient from "../httpClient"
import { useEffect, useState } from "react"

const Navbar = () => {
    const navigate = useNavigate()
    const [areas, setAreas] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            try {
                console.log("no pasa todavía")
                const response = await httpClient.get("http://localhost:5000/api/area/")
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
        <nav className="navbar">
            <h1>Fabertek</h1>
            <a href="/admin/dashboard">Dashboard</a>
            <p>Áreas</p>
            {areas && areas.length > 0 && areas.map(area => (
                <a href={`/admin/area/${area.id}`}>{area.nombre}</a>
            ))}
            <a href="/admin/usuarios">Usuarios</a>
            <a href="/admin/perfil">Perfil</a>
            <button onClick={logOut}>
                Cerrar sesión
            </button>
        </nav>
    )
}

export default Navbar