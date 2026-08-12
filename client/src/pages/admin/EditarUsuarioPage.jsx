import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import httpClient from "../../httpClient"

const EditarUsuarioPage = () => {
    const { id } = useParams()

    const [nombre, setNombre] = useState("")
    const [apellido, setApellido] = useState("")
    const [contraseña, setContraseña] = useState("")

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
        <div className="editar-usuario">
            <form onSubmit={guardarCambios}>
                <label>Nombre</label>
                <input type="text" value={nombre} onChange={e => setNombre(e.target.value)}/>

                <label>Apellido</label>
                <input type="text" value={apellido} onChange={e => setApellido(e.target.value)}/>

                <label>Contraseña</label>
                <input type="text" value={contraseña} onChange={e => setContraseña(e.target.value)}/>

                <button type="submit">Guardar cambios</button>
            </form>
        </div>
    )
}

export default EditarUsuarioPage