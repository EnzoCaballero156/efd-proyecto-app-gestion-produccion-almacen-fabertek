import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar"
import ResumenGeneralCard from "../../components/ResumenGeneralCard.jsx"
import { useSession } from "../../context/SessionContext.jsx"
import httpClient from "../../httpClient.js"

const Dashboard = () => {
    const [materiales, setMateriales] = useState([])

    useEffect(() => {
        try {
            const fetchData = async () => {
                const response = await httpClient.get('http://localhost:5000/api/material')
                setMateriales(response.data)
            }
            fetchData()
        } catch (error) {
            console.log("Error al cargar.")
        }
    }, [])

    return (
        <div className="dashboard">
            <h1>Bienvenido, Administrador</h1>
            <p>Resumen general de la planta</p>
            <hr />
            <div className="container">
                <ResumenGeneralCard 
                    titulo="Órdenes en proceso" 
                    data={materiales.length}
                />
                <ResumenGeneralCard 
                    titulo="Metal procesado (kg)" 
                    data={materiales.length}
                />
                <ResumenGeneralCard 
                    titulo="Observaciones" 
                    data={materiales.length}
                />
                <ResumenGeneralCard 
                    titulo="Reducción de tiempo" 
                    data={materiales.length}
                />
            </div>
        </div>  
    )
}

export default Dashboard