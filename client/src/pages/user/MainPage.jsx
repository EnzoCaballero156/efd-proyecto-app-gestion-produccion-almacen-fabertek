import { useEffect, useState } from "react"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"
import { FaHome, FaWrench, FaIndustry, FaPaintBrush, FaTruck, FaBell } from "react-icons/fa"
import './styles/MainPage.css'

const MainPage = ({ vistaAdmin = false }) => {
  const { user } = useSession()
  const { id } = useParams()

  const [nombreArea, setNombreArea] = useState("")
  const [inventario, setInventario] = useState([])
  const [numAlertas, setNumAlertas] = useState(0)

  const cargarArea = async () => {
    try {
      const response = await httpClient.get(
        vistaAdmin ? `/api/area/${id}` : `/api/area/${user.area.id}`
      )
      setNombreArea(response.data.nombre)
    } catch (error) {
      console.log(error)
    }
  }

  const cargarInventario = async () => {
    try {
      const response = await httpClient.get(
        vistaAdmin ? `/api/inventario/area/${id}` : `/api/inventario/area/${user.area.id}`,
        { 
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        }
      )
      setInventario(response.data)
    } catch (error) {
      console.log(error)
    }
  }

  const cargarNumAlertas = async () => {
    try {
      const response = await httpClient.get('/api/alerta/')
      setNumAlertas(response.data ? response.data.length : 0)
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    cargarArea()
    cargarInventario()
    cargarNumAlertas()
  }, [id])

  const areaKey = nombreArea.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")

  const renderIcon = () => {
    switch (areaKey) {
      case "almacen": return <FaHome />
      case "habilitado": return <FaWrench />
      case "produccion": return <FaIndustry />
      case "pintado": return <FaPaintBrush />
      case "despacho": return <FaTruck />
      default: return <FaHome />
    }
  }

  const enEsperaCount = inventario.filter(item => item.estado === "En espera").length
  const enProcesoCount = inventario.filter(item => item.estado === "En producción").length

  return (
    <div className={`main-page area-theme-${areaKey} ${!vistaAdmin ? 'user-view' : ''}`}>
        {vistaAdmin && (
            <div className="area-header">
                <div className="area-icon-badge">
                {renderIcon()}
                </div>
                <h1>Área de {nombreArea || "Cargando..."}</h1>
            </div>
        )}

      <div className="area-cards-grid">
        <div className="metric-card">
          <span className="metric-title">Stock total (u)</span>
          <span className="metric-value">{inventario.reduce((acumulador, registro) => {
            return acumulador + registro.cantidad
          }, 0)}</span>
        </div>
        <div className="metric-card">
          <span className="metric-title">Materiales</span>
          <span className="metric-value">{inventario.length}</span>
        </div>
        <div className="metric-card">
          <span className="metric-title text-warning">En espera</span>
          <span className="metric-value">{enEsperaCount}</span>
        </div>
        <div className="metric-card">
          <span className="metric-title text-accent">En proceso</span>
          <span className="metric-value">{enProcesoCount}</span>
        </div>
      </div>

      {!vistaAdmin && (
        <div className="actions-section">
          <h3>Acciones rápidas</h3>
          <div className="actions-buttons">
            {areaKey === "almacen" ? (
              <a href="/registrar-material" className="btn-action btn-primary">Registrar material</a>
            ) : (
              <a href="/actualizar-estado" className="btn-action btn-primary">Actualizar estado</a>
            )}

            {areaKey !== "despacho" && (
              <a href="/enviar-material" className="btn-action btn-secondary">
                {areaKey === "almacen" && "Enviar a Habilitado"}
                {areaKey === "habilitado" && "Enviar a Producción"}
                {areaKey === "produccion" && "Enviar a Pintado"}
                {areaKey === "pintado" && "Enviar a Despacho"}
              </a>
            )}

            <a href="/consultar-historial" className="btn-action btn-outline">Consultar historial</a>
            
            <Link to="/alertas" className="btn-action btn-warning btn-with-badge">
              <div className="bell-container">
                <FaBell />
                {numAlertas > 0 && (
                  <span className="notification-badge">
                    {numAlertas > 99 ? "99+" : numAlertas}
                  </span>
                )}
              </div>
              <span>Ver Alertas</span>
            </Link>
          </div>
        </div>
      )}

      <div className="table-section">
        <h3>{areaKey === "almacen" ? "Materiales destacados" : "Órdenes en proceso"}</h3>
        
        {inventario && inventario.length > 0 ? (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Tipo de Material</th>
                  <th>Estado</th>
                  <th>Cantidad</th>
                </tr>
              </thead>
              <tbody>
                {inventario.map((registro, idx) => (
                  <tr key={idx}>
                    <td><strong>{registro.tipoMaterial}</strong></td>
                    <td>
                      <span className={`badge ${registro.estado === 'En espera' || registro.estado === "En alerta" ? 'badge-warning' : 'badge-success'}`}>
                        {registro.estado}
                      </span>
                    </td>
                    <td>{registro.cantidad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="empty-state">
            <p>Inventario vacío.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default MainPage