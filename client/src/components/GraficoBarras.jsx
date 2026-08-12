import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const GraficoBarras = ({ data }) => {
    return (
        <ResponsiveContainer width="50%" height={300}>
            <BarChart data={[
                { name: "Almacén", metalProcesado: data.filter(registro => registro.area === "Almacén").reduce((cantidad, registro) => {return cantidad + registro.cantidad}, 0)},
                { name: "Habilitado", metalProcesado: data.filter(registro => registro.area === "Habilitado").reduce((cantidad, registro) => {return cantidad + registro.cantidad}, 0)},
                { name: "Producción", metalProcesado: data.filter(registro => registro.area === "Producción").reduce((cantidad, registro) => {return cantidad + registro.cantidad}, 0)},
                { name: "Pintado", metalProcesado: data.filter(registro => registro.area === "Pintado").reduce((cantidad, registro) => {return cantidad + registro.cantidad}, 0)},
                { name: "Despacho", metalProcesado: data.filter(registro => registro.area === "Despacho").reduce((cantidad, registro) => {return cantidad + registro.cantidad}, 0)}
            ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="metalProcesado" fill="#1568b1"/>
            </BarChart>
        </ResponsiveContainer>
    )
}

export default GraficoBarras