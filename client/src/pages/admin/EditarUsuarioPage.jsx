import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { FaUserEdit, FaArrowLeft, FaSave, FaEye, FaEyeSlash } from "react-icons/fa"
import httpClient from "../../httpClient"
import './styles/EditarUsuarioPage.css'

const EditarUsuarioPage = () => {
    const { id } = useParams()

    const [nombre, setNombre] = useState("")
    const [apellido, setApellido] = useState("")
    const [contraseña, setContraseña] = useState("")

    const [mostrarContraseña, setMostrarContraseña] = useState(false)

    const cargarUsuario = async () => {
        try {
            const response = await httpClient.get(`http://localhost:5000/api/empleado/id/${id}`)
            const data = response.data
            setNombre(data.nombre)
            setApellido(data.apellido)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        cargarUsuario()
    }, [])

    const guardarCambios = async (e) => {
        e.preventDefault()
        try {
            const response = await httpClient.put(`http://localhost:5000/api/gerente/empleado/editar/${id}`, {
                nombre,
                apellido,
                password: contraseña
            }, 
            {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (response.status == 200) window.location.href = "/admin/usuarios"
        } catch (error) {
            console.log(error)
        }
    }
 
    return (
    <div className="editar-usuario-container">
      <button className="btn-back" onClick={() => navigate('/home')}>
        <FaArrowLeft />
        <span>Volver a la lista</span>
      </button>

      <div className="editar-usuario-card">
        <div className="form-header">
          <div className="form-icon-badge">
            <FaUserEdit />
          </div>
          <h2>Editar Usuario</h2>
          <p>Modifica los datos personales o credenciales del empleado</p>
        </div>

        <form onSubmit={guardarCambios} className="editar-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="nombre">Nombre</label>
              <input
                id="nombre"
                type="text"
                placeholder="Ej. Juan"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="apellido">Apellido</label>
              <input
                id="apellido"
                type="text"
                placeholder="Ej. Pérez"
                value={apellido}
                onChange={e => setApellido(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contraseña">
              Nueva Contraseña <span className="optional-text">(dejar en blanco para no cambiar)</span>
            </label>
            <div className="input-password-wrapper">
              <input
                id="contraseña"
                type={mostrarContraseña ? "text" : "password"}
                placeholder="••••••••"
                value={contraseña}
                onChange={e => setContraseña(e.target.value)}
              />
              <button
                type="button"
                className="btn-toggle-password"
                onClick={() => setMostrarContraseña(!mostrarContraseña)}
              >
                {mostrarContraseña ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={() => navigate(-1)}>
              Cancelar
            </button>
            <button type="submit" className="btn-submit">
              <FaSave />
              <span>Guardar cambios</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditarUsuarioPage