import { useEffect, useState } from "react"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"

const MainPage = () => {
    const { user, setUser } = useSession()
    const [inventario, setInventario] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const response = await httpClient.get(`http://localhost:5000/api/inventario/area/${user.area.id}`, { 
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            setInventario(response.data)
        }
        fetchData()
    }, [])

    return (
        <div className="main-page">
            <div className="dashboard-user">
                <h1>Materiales</h1>
                <p>{inventario.length}</p>
            </div>
            <h2>Acciones rápidas</h2>
            <div className="acciones">
                {user && user.area.nombre === "Almacén" ? (
                    <a href="/registrar-material">Registrar material</a>
                ) : (
                    <a href="/actualizar-estado">Actualizar estado</a>
                )}
                {user && user.area.nombre !== "Despacho" && (
                    <a href="/enviar-material">Enviar al siguiente proceso</a>
                )}
                <a href="/consultar-historial">Consultar historial</a>
            </div>
            <div className="inventario">
                <h1>Inventario</h1>
                {inventario && inventario.length > 0 ? inventario.map(registro => (
                    <div className="registro">
                        <h2>{registro.tipoMaterial}</h2>
                        <h3>{registro.estado}</h3>
                        <p>{registro.cantidad}</p>
                    </div>
                )) : (
                    <h1>Inventario vacío.</h1>
                )}
            </div>
        </div>
    )
}

export default MainPage