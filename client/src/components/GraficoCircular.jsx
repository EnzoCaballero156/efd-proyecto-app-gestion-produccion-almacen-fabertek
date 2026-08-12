import { useState } from "react"
import { Cell, Pie, PieChart, Tooltip } from "recharts"

const GraficoCircular = ({ data }) => {
    return (
        <PieChart width={400} height={400}>
            <Pie
                data={[
                    { name: "En espera", value: data.filter(registro => registro.estado === "En espera").length },
                    { name: "En producción", value: data.filter(registro => registro.estado === "En producción").length },
                    { name: "Producidos", value: data.filter(registro => registro.estado === "Producido").length }
                ]}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={150}
                label
            >
                <Cell key="cell-0" fill="#1568b1" />
                <Cell key="cell-1" fill="#5cace2" />
                <Cell key="cell-2" fill="#51c99b" />
            </Pie>
            <Tooltip />
        </PieChart>
    )
}

export default GraficoCircular