// import { useEffect, useState } from "react"
// import httpClient from "../../httpClient"
// import { useSession } from "../../context/SessionContext"
// import { useParams } from "react-router-dom"

// const MainPage = ({ vistaAdmin = false }) => {
//     const { user, setUser } = useSession()
//     const { id } = useParams()

//     const [nombreArea, setNombreArea] = useState("")
//     const [inventario, setInventario] = useState([])
    
//     const cargarArea = async () => {
//         try {
//             const response = await httpClient.get(vistaAdmin ? `http://localhost:5000/api/area/${id}` : `http://localhost:5000/api/area/${user.area.id}`)
//             setNombreArea(response.data.nombre)
//         } catch (error) {
//             console.log(error)
//         }
//     }

//     const cargarInventario = async () => {
//         try {
//             const response = await httpClient.get(vistaAdmin ? `http://localhost:5000/api/inventario/area/${id}` : `http://localhost:5000/api/inventario/area/${user.area.id}` , { 
//                 headers: {
//                     "Authorization": `Bearer ${localStorage.getItem("token")}`
//                 }
//             })
//             setInventario(response.data)
//         } catch (error) {
//             console.log(error)
//         }
//     }

//     useEffect(() => {
//         cargarArea()
//         cargarInventario()
//     }, [])

//     return (
//         <div className="main-page">
//             { vistaAdmin && (<h1>{nombreArea}</h1>) }
//             <div className="dashboard-user">
//                 <h1>Materiales</h1>
//                 <p>{inventario.length}</p>
//             </div>
//             { !vistaAdmin &&
//                 <>
//                     <h2>Acciones rápidas</h2>
//                     <div className="acciones">
//                         {user && user.area.nombre === "Almacén" ? (
//                             <a href="/registrar-material">Registrar material</a>
//                         ) : (
//                             <a href="/actualizar-estado">Actualizar estado</a>
//                         )}
//                         {user && user.area.nombre !== "Despacho" && (
//                             <a href="/enviar-material">Enviar al siguiente proceso</a>
//                         )}
//                         <a href="/consultar-historial">Consultar historial</a>
//                     </div>
//                 </>
//             }
//             <div className="inventario">
//                 <h1>Inventario</h1>
//                 {inventario && inventario.length > 0 ? inventario.map(registro => (
//                     <div className="registro">
//                         <h2>{registro.tipoMaterial}</h2>
//                         <h3>{registro.estado}</h3>
//                         <p>{registro.cantidad}</p>
//                     </div>
//                 )) : (
//                     <h1>Inventario vacío.</h1>
//                 )}
//             </div>
//         </div>
//     )
// }

// export default MainPage
import { useEffect, useState } from "react"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"
import { useParams } from "react-router-dom"
import { FaHome, FaWrench, FaIndustry, FaPaintBrush, FaTruck } from "react-icons/fa"
import './styles/MainPage.css'

const MainPage = ({ vistaAdmin = false }) => {
  const { user } = useSession()
  const { id } = useParams()

  const [nombreArea, setNombreArea] = useState("")
  const [inventario, setInventario] = useState([])

  const cargarArea = async () => {
    try {
      const response = await httpClient.get(
        vistaAdmin ? `http://localhost:5000/api/area/${id}` : `http://localhost:5000/api/area/${user.area.id}`
      )
      setNombreArea(response.data.nombre)
    } catch (error) {
      console.log(error)
    }
  }

  const cargarInventario = async () => {
    try {
      const response = await httpClient.get(
        vistaAdmin ? `http://localhost:5000/api/inventario/area/${id}` : `http://localhost:5000/api/inventario/area/${user.area.id}`,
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

  useEffect(() => {
    cargarArea()
    cargarInventario()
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
          <span className="metric-title">Stock total (kg)</span>
          <span className="metric-value">12,450</span>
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
                      <span className={`badge ${registro.estado === 'En espera' ? 'badge-warning' : 'badge-success'}`}>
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