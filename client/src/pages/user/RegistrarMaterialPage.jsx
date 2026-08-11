import { useState } from "react"
import httpClient from "../../httpClient"
import { useSession } from "../../context/SessionContext"

const RegistrarMaterialPage = () => {
    const { user, setUser } = useSession()

    const [tipoMaterial, setTipoMaterial] = useState("")
    const [cantidad, setCantidad] = useState("")

    const registrarMaterial = async (e) => {
        e.preventDefault()
        try {
            const response = await httpClient.post('http://localhost:5000/api/material/registrar', {
                areaID: user.area.id,
                tipoMaterial: tipoMaterial,
                cantidad: cantidad,
                estado: "En espera"
            }, {
                headers: {
                    "Authorization": `Bearer ${localStorage.getItem("token")}`
                }
            }) 
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div className="registrar-material">
            <h1>Registrar material</h1>
            <form onSubmit={registrarMaterial}>
                <label>Tipo de material</label>
                <input type="text" value={tipoMaterial} onChange={e => setTipoMaterial(e.target.value)}/>
                <label>Cantidad</label>
                <input type="text" value={cantidad} onChange={e => setCantidad(e.target.value)}/>

                <button type="submit">Registrar</button>
            </form>
        </div>
    )
}

export default RegistrarMaterialPage