import { useEffect, useState } from "react"
import { useSession } from "../../context/SessionContext"
import httpClient from "../../httpClient"

const EnviarMaterialPage = () => {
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
    const [cantidad, setCantidad] = useState("")

    const enviarMaterial = async (e) => {
        e.preventDefault()
        try {
            const response = await httpClient.post('http://localhost:5000/api/material/enviar/siguiente-proceso', {
                areaActualID: user.area.id,
                materialID: materialElegido.id,
                cantidad: cantidad
            }, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (response.status == 200) cargarInventario()
        } catch (error) {
            console.log("error")
        }
    }

    return (
        <div className="enviar-material">
            <form onSubmit={enviarMaterial}>
                <h1>Enviar material</h1>
                <h2>{materialElegido ? `Tipo de material elegido: ${materialElegido.tipoMaterial}` : "Elige un material."}</h2>
                <label>Cantidad</label>
                <input type="number" value={cantidad} onChange={e => setCantidad(e.target.value)}/>

                <button type="submit" disabled={materialElegido == null}>Enviar</button>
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

export default EnviarMaterialPage