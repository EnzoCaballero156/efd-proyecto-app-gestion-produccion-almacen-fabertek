import { useEffect, useState } from "react"
import { useSession } from "../../context/SessionContext"
import httpClient from "../../httpClient"
import { FaPaperPlane, FaArrowLeft, FaCheckCircle, FaHandPointer } from "react-icons/fa"
import "./styles/EnviarMaterialPage.css"
import { useNavigate } from "react-router-dom"

const EnviarMaterialPage = () => {
    const { user, setUser } = useSession()
    const navigate = useNavigate()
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
        <div className="enviar-material-container">
        <button className="btn-back" onClick={() => navigate('/home')}>
            <FaArrowLeft />
            <span>Volver al panel</span>
        </button>

        <div className="enviar-material-grid">
            <div className="form-card-section">
            <div className="form-header">
                <div className="form-icon-badge">
                <FaPaperPlane />
                </div>
                <h2>Enviar Material</h2>
                <p>Selecciona un ítem de la tabla y define la cantidad a transferir</p>
            </div>
            <div className={`selected-material-banner ${materialElegido ? "active" : ""}`}>
                {materialElegido ? (
                <>
                    <FaCheckCircle className="icon-check" />
                    <div>
                    <span className="banner-label">Material seleccionado:</span>
                    <strong>{materialElegido.tipoMaterial}</strong>
                    </div>
                </>
                ) : (
                <>
                    <FaHandPointer className="icon-pointer" />
                    <span>Haz clic en una fila de la tabla para seleccionar un material.</span>
                </>
                )}
            </div>

            <form onSubmit={enviarMaterial} className="enviar-form">
                <div className="form-group">
                <label htmlFor="cantidad">Cantidad a enviar</label>
                <input
                    id="cantidad"
                    type="number"
                    min="1"
                    max={materialElegido ? materialElegido.cantidad : undefined}
                    placeholder={materialElegido ? `Máx. disponible: ${materialElegido.cantidad}` : "Ingresa la cantidad"}
                    value={cantidad}
                    onChange={e => setCantidad(e.target.value)}
                    disabled={!materialElegido}
                />
                </div>

                <button 
                    type="submit" 
                    className="btn-submit" 
                    disabled={!materialElegido || !cantidad}
                >
                <FaPaperPlane />
                <span>Enviar a Siguiente Proceso</span>
                </button>
            </form>
            </div>

            <div className="table-card-section">
            <div className="table-header-info">
                <h3>Inventario Disponible</h3>
                <span>{inventario ? inventario.length : 0} ítems en total</span>
            </div>

            <div className="table-container">
                <table>
                <thead>
                    <tr>
                    <th>Tipo de material</th>
                    <th>Estado</th>
                    <th>Cantidad Disp.</th>
                    </tr>
                </thead>
                <tbody>
                    {inventario && inventario.length > 0 ? (
                    inventario.map((material, idx) => {
                        const isSelected = materialElegido && materialElegido.id === material.id
                        return (
                        <tr 
                            key={material.id || idx} 
                            onClick={() => setMaterialElegido(material)}
                            className={`selectable-row ${isSelected ? "selected-row" : ""}`}
                        >
                            <td><strong>{material.tipoMaterial}</strong></td>
                            <td>
                            <span className={`badge ${material.estado === 'En espera' ? 'badge-warning' : 'badge-success'}`}>
                                {material.estado}
                            </span>
                            </td>
                            <td>{material.cantidad}</td>
                        </tr>
                        )
                    })
                    ) : (
                    <tr>
                        <td colSpan="3" className="empty-table-cell">
                        No hay materiales disponibles.
                        </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
            </div>
        </div>
        </div>
  )
}

export default EnviarMaterialPage