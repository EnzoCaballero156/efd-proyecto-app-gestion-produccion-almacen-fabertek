import { useEffect, useState } from "react"
import httpClient from "../../httpClient"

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
        <div className="usuarios-page">
            <div className="lista-usuarios">
                {usuarios && usuarios.length > 0 ? usuarios.map(usuario => (
                    <div className="usuario-card" key={usuario.id}>
                        <h1>{usuario.nombre}</h1>
                        <h2>{usuario.apellido}</h2>
                        <p>Nombre de usuario: {usuario.username}</p>
                        <p>Contraseña: {usuario.password}</p>
                        <p>Area: {usuario.area.nombre}</p>
                        <a href={`/admin/usuarios/editar/${usuario.id}`}>Editar</a>
                        <a onClick={() => eliminar(usuario.id)}>Eliminar</a>
                    </div>
                )) : (
                    <h1>No hay usuarios registrados.</h1>
                )}
            </div>
            <div className="form-registro">
                <h1>Registrar usuarios</h1>
                <form onSubmit={registrar}>
                    <label>Nombre</label>
                    <input type="text" value={nombre} onChange={e => setNombre(e.target.value)} required/>
                    <label>Apellido</label>
                    <input type="text" value={apellido} onChange={e => setApellido(e.target.value)} required/>
                    <label>Nombre de usuario</label>
                    <input type="text" value={username} onChange={e => setUsername(e.target.value)} required/>
                    <label>Contraseña</label>
                    <input type="text" value={password} onChange={e => setPassword(e.target.value)} required/>
                    <label>Área</label>
                    <select value={area} onChange={e => setArea(e.target.value)} required>
                        <option value="Almacén">Almacén</option>
                        <option value="Habilitado">Habilitado</option>
                        <option value="Producción">Producción</option>
                        <option value="Pintado">Pintado</option>
                        <option value="Despacho">Despacho</option>
                    </select>
                    <button type="submit">Registrar</button>
                </form>
            </div>
        </div>
    )
}

export default UsuariosPage