import { useEffect, useState } from "react"
import { useSession } from "../../context/SessionContext"
import httpClient from "../../httpClient"
import { FaHistory, FaArrowLeft, FaExchangeAlt } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import './styles/ConsultarHistorialPage.css'

const ConsultarHistorialPage = () => {
    const { user } = useSession()
    const navigate = useNavigate()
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

    const formatearFecha = (fecha) => {
        if (!fecha) return <span className="text-pending">En proceso</span>
        return new Date(fecha).toLocaleDateString("es-ES", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
        })
    }

    return (
        <div className="historial-container">
        <button className="btn-back" onClick={() => navigate(-1)}>
            <FaArrowLeft />
            <span>Volver al panel</span>
        </button>

        <div className="historial-card">
            <div className="historial-header">
            <div className="header-title-group">
                <div className="historial-icon-badge">
                <FaHistory />
                </div>
                <div>
                <h2>Historial de Movimientos</h2>
                <p>Registro de entradas y salidas para el área de <strong>{user?.area?.nombre || "Cargando..."}</strong></p>
                </div>
            </div>
            
            <div className="historial-badge-count">
                <FaExchangeAlt />
                <span>{historial ? historial.length : 0} Registros</span>
            </div>
            </div>

            <div className="table-container">
            <table>
                <thead>
                <tr>
                    <th>Tipo de material</th>
                    <th>Fecha de entrada</th>
                    <th>Fecha de salida</th>
                </tr>
                </thead>
                <tbody>
                {historial && historial.length > 0 ? (
                    historial.map((material, idx) => (
                    <tr key={material.id || idx}>
                        <td>
                        <strong className="material-title">{material.tipoMaterial}</strong>
                        </td>
                        <td>{formatearFecha(material.entrada)}</td>
                        <td>{formatearFecha(material.salida)}</td>
                    </tr>
                    ))
                ) : (
                    <tr>
                    <td colSpan="3" className="empty-table-cell">
                        No hay registro de movimientos en esta área.
                    </td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>
        </div>
        </div>
    )
}

export default ConsultarHistorialPage