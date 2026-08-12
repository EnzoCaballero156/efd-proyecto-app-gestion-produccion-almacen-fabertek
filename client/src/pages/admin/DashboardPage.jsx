import { useEffect, useState } from "react"
import Navbar from "../../components/Navbar.jsx"
import ResumenGeneralCard from "../../components/ResumenGeneralCard.jsx"
import ResumenAreaCard from "../../components/ResumenAreaCard.jsx"
import httpClient from "../../httpClient.js"
import GraficoCircular from "../../components/GraficoCircular.jsx"
import GraficoBarras from "../../components/GraficoBarras.jsx"
import './styles/DashboardPage.css'

const DashboardPage = () => {
    const [materiales, setMateriales] = useState([])
    const [inventarios, setInventarios] = useState([])

    const cargarMateriales = async () => {
        try {
            const response = await httpClient.get('http://localhost:5000/api/material/')
            setMateriales(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    const cargarInventarios = async () => {
        try {
            const response = await httpClient.get('http://localhost:5000/api/inventario/')
            setInventarios(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        cargarMateriales()
        cargarInventarios()
    }, [])

    return (
        <div className="dashboard-page">
            <h1>Bienvenido, Administrador</h1>
            <p>Resumen general de la planta</p>
            <hr />
            <div className="container">
                <ResumenGeneralCard 
                    titulo="Metal procesado (u)" 
                    data={inventarios.reduce((acumulador, inventario) => {
                        return acumulador + inventario.cantidad
                    }, 0)}
                />
                <ResumenGeneralCard 
                    titulo="Órdenes en espera" 
                    data={inventarios.filter(registro => registro.estado === "En espera").length}
                />
                <ResumenGeneralCard 
                    titulo="Órdenes en proceso" 
                    data={inventarios.filter(registro => registro.estado === "En producción").length}
                />
                <ResumenGeneralCard 
                    titulo="Órdenes producidos" 
                    data={inventarios.filter(registro => registro.estado === "Producido").length}
                />
            </div>

            <p>Resumen por área</p>
            <div className="container">
                <ResumenAreaCard 
                    nombreArea="Almacén"
                    subtitulo="Stock total (u)"
                    data={inventarios.filter(registro => registro.area === "Almacén")
                        .reduce((cantidad, registro) => {
                            return cantidad + registro.cantidad
                        }, 0)}
                    cantidadMateriales={inventarios && inventarios.filter(registro => registro.area === "Almacén").length}
                    colorClass="resumen-area-almacen"
                />
                <ResumenAreaCard 
                    nombreArea="Habilitado"
                    subtitulo="En proceso"
                    data={inventarios.filter(registro => registro.area === "Habilitado" && registro.estado === "En producción").length}
                    cantidadMateriales={inventarios && inventarios.filter(registro => registro.area === "Habilitado").length}
                    colorClass="resumen-area-habilitado"        
                />
                <ResumenAreaCard 
                    nombreArea="Producción"
                    subtitulo="En proceso"
                    data={inventarios.filter(registro => registro.area === "Producción" && registro.estado === "En producción").length}
                    cantidadMateriales={inventarios && inventarios.filter(registro => registro.area === "Producción").length}
                    colorClass="resumen-area-produccion"
                />
                <ResumenAreaCard 
                    nombreArea="Pintado"
                    subtitulo="En proceso"
                    data={inventarios.filter(registro => registro.area === "Pintado" && registro.estado === "En producción").length}
                    cantidadMateriales={inventarios && inventarios.filter(registro => registro.area === "Pintado").length}
                    colorClass="resumen-area-pintado"
                />
                <ResumenAreaCard 
                    nombreArea="Despacho"
                    subtitulo="En proceso"
                    data={inventarios.filter(registro => registro.area === "Despacho" && registro.estado === "En producción").length}
                    cantidadMateriales={inventarios && inventarios.filter(registro => registro.area === "Despacho").length}
                    colorClass="resumen-area-despacho"
                />
            </div>
            <div className="avance-ordenes">
                <p>Avance de órdenes de trabajo</p>
                <GraficoCircular data={inventarios} />
            </div>
            <div className="grafico-metal-procesado">
                <p>Metal procesado por área (u)</p>
                <GraficoBarras data={inventarios} />
            </div>
        </div>  
    )
}

export default DashboardPage