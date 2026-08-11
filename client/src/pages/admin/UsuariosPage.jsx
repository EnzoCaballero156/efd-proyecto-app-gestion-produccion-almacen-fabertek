import { useEffect, useState } from "react"
import httpClient from "../../httpClient"

const UsuariosPage = () => {
    const [usuarios, setUsuarios] = useState([])

    const [nombre, setNombre] = useState("")
    const [apellido, setApellido] = useState("")
    const [email, setEmail] = useState("")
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
                email,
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
            console.log("usuarios no cargasdos")
        }
    }

    return (
        <div className="usuarios-page">
            <div className="lista-usuarios">
                {usuarios && usuarios.length > 0 ? usuarios.map(usuario => (
                    <div className="usuario-card" key={usuario.id}>
                        <h1>{usuario.nombre}</h1>
                        <h2>{usuario.apellido}</h2>
                        <p>Email: {usuario.email}</p>
                        <p>Contraseña: {usuario.password}</p>
                        <p>Area: {usuario.area.nombre}</p>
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
                    <label>Email</label>
                    <input type="text" value={email} onChange={e => setEmail(e.target.value)} required/>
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