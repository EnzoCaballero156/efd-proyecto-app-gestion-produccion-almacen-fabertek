import { useEffect, useState } from "react"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"
import { useParams } from "react-router-dom"

const MainPage = ({ vistaAdmin = false }) => {
    const { user, setUser } = useSession()
    const { id } = useParams()

    const [nombreArea, setNombreArea] = useState("")
    const [inventario, setInventario] = useState([])
    
    const cargarArea = async () => {
        try {
            const response = await httpClient.get(vistaAdmin ? `http://localhost:5000/api/area/${id}` : `http://localhost:5000/api/area/${user.area.id}`)
            setNombreArea(response.data.nombre)
        } catch (error) {
            console.log(error)
        }
    }

    const cargarInventario = async () => {
        try {
            const response = await httpClient.get(vistaAdmin ? `http://localhost:5000/api/inventario/area/${id}` : `http://localhost:5000/api/inventario/area/${user.area.id}` , { 
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            setInventario(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        cargarArea()
        cargarInventario()
    }, [])

    return (
        <div className="main-page">
            { vistaAdmin && (<h1>{nombreArea}</h1>) }
            <div className="dashboard-user">
                <h1>Materiales</h1>
                <p>{inventario.length}</p>
            </div>
            { !vistaAdmin &&
                <>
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
                </>
            }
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