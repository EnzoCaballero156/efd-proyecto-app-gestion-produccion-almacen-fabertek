import { useEffect, useState } from "react"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"
import { FaArrowLeft, FaExclamationTriangle, FaCheckCircle, FaInfoCircle } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import './styles/VerAlertasPage.css'

const VerAlertasPage = ({ vistaAdmin = false }) => {
    const { user, setUser } = useSession()
    const [alertas, setAlertas] = useState([])

    const navigate = useNavigate()

    const cargarAlertas = async () => {
        try {
            const response = await httpClient.get(vistaAdmin ? '/api/alerta/' :`/api/alerta/area/${user.area.id}`)
            setAlertas(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        cargarAlertas()
    }, [])

    return (
        <div className="ver-alertas-page">
            {!vistaAdmin && (
                <button className="btn-back" onClick={() => navigate('/home')}>
                    <FaArrowLeft /> Volver
                </button>
            )}

            <div className="page-header">
                <FaExclamationTriangle className="header-icon" />
                <h1>Panel de Alertas</h1>
            </div>

            <div className="ver-alertas">
                {alertas && alertas.length > 0 ? (
                alertas.map((alerta, idx) => (
                    <div className="alerta-card" key={alerta.id || idx}>
                    <div className="alerta-card-header">
                        <h1>Alerta de: <span>{alerta.tipoMaterial}</span></h1>
                    </div>
                    <div className="alerta-card-body">
                        <p className="detalle-label">
                        <FaInfoCircle /> DETALLE
                        </p>
                        <p className="detalle-texto">{alerta.detalles}</p>
                    </div>
                    </div>
                ))
                ) : (
                <div className="empty-alertas">
                    <FaCheckCircle className="empty-icon" />
                    <h1>No hay alertas hasta este momento.</h1>
                    <p>Todo el inventario se encuentra dentro de los parámetros normales.</p>
                </div>
                )}
            </div>
        </div>
    )
}

export default VerAlertasPage