import { useEffect, useState } from "react"
import { useSession } from "../../context/SessionContext"
import httpClient from "../../httpClient"

const ActualizarEstadoPage = () => {
    const { user, setUser } = useSession()
    const [inventario, setInventario] = useState([])
    
    const cargarInventario = async () => {
        const response = await httpClient.get(`http://localhost:5000/api/inventario/area/${user.area.id}`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        })
        setInventario(response.data)
    }

    useEffect(() => {
        cargarInventario()
    }, [])
    
    const [materialElegido, setMaterialElegido] = useState(null)
    const [nuevoEstado, setNuevoEstado] = useState("")

    const actualizarEstadoMaterial = async (e) => {
        e.preventDefault()
        console.log(nuevoEstado)
        try {
            const response = await httpClient.put(`http://localhost:5000/api/material/actualizar-estado/${materialElegido.id}`, {
                areaID: user.area.id,
                estado: nuevoEstado
            }, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (response.status == 200) cargarInventario()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="actualizar-estado">
            <form onSubmit={actualizarEstadoMaterial}>
                <h1>Actualizar estado</h1>
                <h2>{materialElegido ? `Tipo de material elegido: ${materialElegido.tipoMaterial}` : "Elige un material."}</h2>
                <label>Estado</label>
                <select value={nuevoEstado} onChange={e => setNuevoEstado(e.target.value)} required>
                    <option value="En espera">En espera</option>
                    <option value="En producción">En producción</option>
                    <option value="Producido">Producido</option>
                </select>
                <button type="submit" disabled={materialElegido == null}>Guardar cambios</button>
            </form>
            <table>
                <tr>
                    <th>Tipo de material</th>
                    <th>Estado</th>
                    <th>Cantidad</th>
                </tr>
                {inventario && inventario.length > 0 && inventario.map(material => (
                    <tr onClick={() => setMaterialElegido(material)}>
                        <td>{material.tipoMaterial}</td>
                        <td>{material.estado}</td>
                        <td>{material.cantidad}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

export default ActualizarEstadoPage