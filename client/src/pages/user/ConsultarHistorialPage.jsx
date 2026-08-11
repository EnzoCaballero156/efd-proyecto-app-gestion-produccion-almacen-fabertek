import { useEffect, useState } from "react"
import { useSession } from "../../context/SessionContext"
import httpClient from "../../httpClient"

const ConsultarHistorialPage = () => {
    const { user, setUser } = useSession()
    const [historial, setHistorial] = useState([])

    const cargarHistorial = async () => {
        const response = await httpClient.get(`http://localhost:5000/api/historial/area/${user.area.id}`, {
            headers: {
                "Authorization": `Bearer ${localStorage.getItem("token")}`
            }
        })
        setHistorial(response.data)
    }

    useEffect(() => {
        cargarHistorial()
    }, [])

    return (
        <div>
            <h1>Historial del movimientos del área {`(${user.area.nombre})`}</h1>
            <table>
                <tr>
                    <th>Tipo de material</th>
                    <th>Fecha de entrada</th>
                    <th>Fecha de salida</th>
                </tr>
                {historial && historial.length > 0 && historial.map(material => (
                    <tr>
                        <td>{material.tipoMaterial}</td>
                        <td>{material.entrada}</td>
                        <td>{material.salida}</td>
                    </tr>
                ))}
            </table>
        </div>
    )
}

export default ConsultarHistorialPage