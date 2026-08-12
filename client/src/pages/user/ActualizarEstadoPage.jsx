import { useEffect, useState } from "react"
import { useSession } from "../../context/SessionContext"
import httpClient from "../../httpClient"
import { FaSyncAlt, FaArrowLeft, FaCheckCircle, FaHandPointer, FaSave } from "react-icons/fa"
import { useNavigate } from "react-router-dom"
import './styles/ActualizarEstadoPage.css'

const ActualizarEstadoPage = () => {
    const { user, setUser } = useSession()
    const navigate = useNavigate()
    const [inventario, setInventario] = useState([])
    
    const cargarInventario = async () => {
        const response = await httpClient.get(`/api/inventario/area/${user.area.id}`, {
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
    const [detalles, setDetalles] = useState("")

    const actualizarEstadoMaterial = async (e) => {
        e.preventDefault()
        console.log(nuevoEstado)
        try {
            const response = await httpClient.put(`/api/material/actualizar-estado/${materialElegido.id}`, {
                areaID: user.area.id,
                estado: nuevoEstado,
                detalles: detalles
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
        <div className="actualizar-estado-container">
      <button className="btn-back" onClick={() => navigate('/home')}>
        <FaArrowLeft />
        <span>Volver al panel</span>
      </button>

      <div className="actualizar-estado-grid">
        <div className="form-card-section">
          <div className="form-header">
            <div className="form-icon-badge">
              <FaSyncAlt />
            </div>
            <h2>Actualizar Estado</h2>
            <p>Selecciona un material de la lista para modificar su estado actual</p>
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

          <form onSubmit={actualizarEstadoMaterial} className="actualizar-form">
            <div className="form-group">
              <label htmlFor="nuevoEstado">Nuevo Estado</label>
              <select
                id="nuevoEstado"
                value={nuevoEstado}
                onChange={e => setNuevoEstado(e.target.value)}
                disabled={!materialElegido}
                required
              >
                <option value="En espera">En espera</option>
                <option value="En producción">En producción</option>
                <option value="En alerta">En alerta</option>
                <option value="Producido">Producido</option>
              </select>
              {nuevoEstado === "En alerta" && (<>
                <label htmlFor="detalles">Detalles</label>
                <input
                  id="detalles"
                  type="text"
                  placeholder={"Ingresa los detalles de la alerta..."}
                  value={detalles}
                  onChange={e => setDetalles(e.target.value)}
                  disabled={!materialElegido}
                />
              </>)}
            </div>

            <button 
              type="submit" 
              className="btn-submit" 
              disabled={!materialElegido}
            >
              <FaSave />
              <span>Guardar Cambios</span>
            </button>
          </form>
        </div>

        <div className="table-card-section">
          <div className="table-header-info">
            <h3>Inventario del Área</h3>
            <span>{inventario ? inventario.length : 0} ítems registrados</span>
          </div>

          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Tipo de material</th>
                  <th>Estado Actual</th>
                  <th>Cantidad</th>
                </tr>
              </thead>
              <tbody>
                {inventario && inventario.length > 0 ? (
                  inventario.map((material, idx) => {
                    const isSelected = materialElegido && materialElegido.id === material.id
                    return (
                      <tr 
                        key={material.id || idx} 
                        onClick={() => {
                          setMaterialElegido(material)
                          setNuevoEstado(material.estado) // Preselecciona el estado actual del ítem
                        }}
                        className={`selectable-row ${isSelected ? "selected-row" : ""}`}
                      >
                        <td><strong>{material.tipoMaterial}</strong></td>
                        <td>
                          <span className={`badge badge-${material.estado.toLowerCase().replace(/\s+/g, '-')}`}>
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

export default ActualizarEstadoPage