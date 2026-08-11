import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar.jsx"
import ResumenGeneralCard from "../../components/ResumenGeneralCard.jsx"
import httpClient from "../../httpClient.js"

const DashboardPage = () => {
    const [materiales, setMateriales] = useState([])
    const [inventarios, setInventarios] = useState([])

    const cargarMateriales = () => {
        try {
            const response = await httpClient.get('http://localhost:5000/api/material/')
            setMateriales(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    const cargarInventarios = () => {
        try {
            const response = await httpClient.get('http://localhost:5000/api/inventario/')
            setInventarios(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
    }, [])

    return (
        <div className="dashboard-page">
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

export default DashboardPage