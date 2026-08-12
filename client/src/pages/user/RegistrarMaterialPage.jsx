import { useState } from "react"
import { useNavigate } from "react-router-dom"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"
import { FaBoxes, FaArrowLeft, FaCheckCircle, FaExclamationCircle } from "react-icons/fa"
import "./styles/RegistrarMaterialPage.css"

const RegistrarMaterialPage = () => {
  const { user } = useSession()
  const navigate = useNavigate()

  const [tipoMaterial, setTipoMaterial] = useState("")
  const [cantidad, setCantidad] = useState("")
  const [cargando, setCargando] = useState(false)
  const [mensaje, setMensaje] = useState({ tipo: "", texto: "" })

  const registrarMaterial = async (e) => {
    e.preventDefault()
    setMensaje({ tipo: "", texto: "" })

    if (!tipoMaterial.trim() || !cantidad) {
      setMensaje({ tipo: "error", texto: "Por favor completa todos los campos." })
      return
    }

    setCargando(true)

    try {
      await httpClient.post(
        'http://localhost:5000/api/material/registrar',
        {
          areaID: user.area.id,
          tipoMaterial: tipoMaterial,
          cantidad: Number(cantidad),
          estado: "En espera"
        },
        {
          headers: {
            "Authorization": `Bearer ${localStorage.getItem("token")}`
          }
        }
      )

      setMensaje({ tipo: "exito", texto: "Material registrado correctamente." })
      setTipoMaterial("")
      setCantidad("")

      setTimeout(() => {
        navigate("/home")
      }, 1500)

    } catch (error) {
      console.log(error)
      setMensaje({ 
        tipo: "error", 
        texto: error.response?.data?.message || "Ocurrió un error al registrar el material." 
      })
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="form-page-container">
      <div className="form-card">
        <button className="btn-back" onClick={() => navigate(-1)}>
          <FaArrowLeft />
          <span>Volver al panel</span>
        </button>

        {/* Encabezado del Formulario */}
        <div className="form-header">
          <div className="form-icon-badge">
            <FaBoxes />
          </div>
          <h2>Registrar Material</h2>
          <p>Ingresa los detalles del nuevo material para el área de Almacén</p>
        </div>

        {mensaje.texto && (
          <div className={`alert-banner ${mensaje.tipo}`}>
            {mensaje.tipo === "exito" ? <FaCheckCircle /> : <FaExclamationCircle />}
            <span>{mensaje.texto}</span>
          </div>
        )}

        <form onSubmit={registrarMaterial} className="material-form">
          <div className="form-group">
            <label htmlFor="tipoMaterial">Tipo de material</label>
            <input
              id="tipoMaterial"
              type="text"
              placeholder="Ej. Placa de Acero AJ6, Tubo Estructural..."
              value={tipoMaterial}
              onChange={e => setTipoMaterial(e.target.value)}
              disabled={cargando}
            />
          </div>

          <div className="form-group">
            <label htmlFor="cantidad">Cantidad (kg / unidades)</label>
            <input
              id="cantidad"
              type="number"
              min="1"
              placeholder="Ej. 500"
              value={cantidad}
              onChange={e => setCantidad(e.target.value)}
              disabled={cargando}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-submit" disabled={cargando}>
              {cargando ? "Registrando..." : "Registrar Material"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default RegistrarMaterialPage