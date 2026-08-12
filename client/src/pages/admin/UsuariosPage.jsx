import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { FaUserPlus, FaUserCog, FaEdit, FaTrashAlt, FaBuilding, FaUser, FaLock } from "react-icons/fa"
import httpClient from "../../httpClient"
import './styles/UsuariosPage.css'

const UsuariosPage = () => {
    const [usuarios, setUsuarios] = useState([])

    const [nombre, setNombre] = useState("")
    const [apellido, setApellido] = useState("")
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [area, setArea] = useState("Almacén")

    const cargarUsuarios = async () => {
        try {
            const response = await httpClient.get('http://localhost:5000/api/empleado/')
            setUsuarios(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        cargarUsuarios()
    }, [])

    const registrar = async (e) => {
        e.preventDefault()
        try {
            const response = await httpClient.post("http://localhost:5000/api/gerente/registrar-empleado", {
                nombre,
                apellido,
                username,
                password,
                area
            }, 
            {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (response.status == 200) cargarUsuarios()
        } catch (error) {
            console.log(error)
        }
    }

    const eliminar = async (id) => {
        try {
            const response = await httpClient.delete(`http://localhost:5000/api/gerente/empleado/eliminar/${id}`,
            {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            })
            if (response.status == 200) cargarUsuarios()
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="usuarios-page-container">
            <div className="page-header">
                <h1>Gestión de Usuarios</h1>
                <p>Administra las cuentas de acceso y registra nuevo personal para las áreas.</p>
            </div>

            <div className="usuarios-layout">
                <div className="section-card lista-section">
                <div className="section-header">
                    <div className="icon-badge blue">
                    <FaUserCog />
                    </div>
                    <div>
                    <h2>Usuarios Registrados</h2>
                    <span className="badge-count">{usuarios.length} Registros</span>
                    </div>
                </div>

                <div className="usuarios-grid">
                    {usuarios && usuarios.length > 0 ? (
                    usuarios.map((usuario) => (
                        <div className="usuario-card" key={usuario.id}>
                        <div className="card-top">
                            <div className="user-avatar">
                            {usuario.nombre?.charAt(0)}{usuario.apellido?.charAt(0)}
                            </div>
                            <div className="user-main-info">
                            <h3>{usuario.nombre} {usuario.apellido}</h3>
                            <span className="area-badge">
                                <FaBuilding /> {usuario.area?.nombre || "Sin área"}
                            </span>
                            </div>
                        </div>

                        <div className="card-details">
                            <div className="detail-row">
                            <span className="label">Usuario:</span>
                            <span className="value">{usuario.username}</span>
                            </div>
                            <div className="detail-row">
                            <span className="label">Contraseña:</span>
                            <span className="value password-dots">••••••••</span>
                            </div>
                        </div>

                        <div className="card-actions">
                            <Link to={`/admin/usuarios/editar/${usuario.id}`} className="btn-action edit">
                            <FaEdit />
                            <span>Editar</span>
                            </Link>
                            <button 
                            type="button" 
                            onClick={() => eliminar(usuario.id)} 
                            className="btn-action delete"
                            >
                            <FaTrashAlt />
                            <span>Eliminar</span>
                            </button>
                        </div>
                        </div>
                    ))
                    ) : (
                    <div className="empty-state">
                        <p>No hay usuarios registrados actualmente.</p>
                    </div>
                    )}
                </div>
                </div>

                <div className="section-card form-section">
                <div className="section-header">
                    <div className="icon-badge green">
                    <FaUserPlus />
                    </div>
                    <div>
                    <h2>Registrar Usuario</h2>
                    <p className="subtitle">Crea un nuevo usuario en el sistema</p>
                    </div>
                </div>

                <form onSubmit={registrar} className="form-registro">
                    <div className="form-group-row">
                    <div className="form-group">
                        <label>Nombre</label>
                        <div className="input-with-icon">
                        <FaUser className="input-icon" />
                        <input
                            type="text"
                            placeholder="Ej. Carlos"
                            value={nombre}
                            onChange={(e) => setNombre(e.target.value)}
                            required
                        />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Apellido</label>
                        <input
                        type="text"
                        placeholder="Ej. Mendoza"
                        value={apellido}
                        onChange={(e) => setApellido(e.target.value)}
                        required
                        />
                    </div>
                    </div>

                    <div className="form-group">
                    <label>Nombre de usuario</label>
                    <input
                        type="text"
                        placeholder="Ej. cmendoza"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    </div>

                    <div className="form-group">
                    <label>Contraseña</label>
                    <div className="input-with-icon">
                        <FaLock className="input-icon" />
                        <input
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        />
                    </div>
                    </div>

                    <div className="form-group">
                    <label>Área asignada</label>
                    <select value={area} onChange={(e) => setArea(e.target.value)} required>
                        <option value="" disabled>Selecciona un área</option>
                        <option value="Almacén">Almacén</option>
                        <option value="Habilitado">Habilitado</option>
                        <option value="Producción">Producción</option>
                        <option value="Pintado">Pintado</option>
                        <option value="Despacho">Despacho</option>
                    </select>
                    </div>

                    <button type="submit" className="btn-submit">
                    <FaUserPlus />
                    <span>Registrar Usuario</span>
                    </button>
                </form>
                </div>
            </div>
        </div>
    )
}

export default UsuariosPage