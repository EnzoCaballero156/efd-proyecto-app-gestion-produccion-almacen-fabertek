import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip, Cell } from "recharts"

const GraficoBarras = ({ data }) => {
    const chartData = [
    { 
      name: "Almacén", 
      metalProcesado: data.filter(r => r.area === "Almacén").reduce((acc, r) => acc + r.cantidad, 0)
    },
    { 
      name: "Habilitado", 
      metalProcesado: data.filter(r => r.area === "Habilitado").reduce((acc, r) => acc + r.cantidad, 0)
    },
    { 
      name: "Producción", 
      metalProcesado: data.filter(r => r.area === "Producción").reduce((acc, r) => acc + r.cantidad, 0)
    },
    { 
      name: "Pintado", 
      metalProcesado: data.filter(r => r.area === "Pintado").reduce((acc, r) => acc + r.cantidad, 0)
    },
    { 
      name: "Despacho", 
      metalProcesado: data.filter(r => r.area === "Despacho").reduce((acc, r) => acc + r.cantidad, 0)
    }
  ]

  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: "#64748b", fontSize: 12, fontWeight: 500 }} 
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: "#94a3b8", fontSize: 12 }} 
        />
        <Tooltip 
          cursor={{ fill: "#f8fafc" }} 
          contentStyle={{ 
            borderRadius: "10px", 
            border: "none", 
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.08)",
            fontWeight: "600"
          }} 
        />
        <Bar 
          dataKey="metalProcesado" 
          fill="#2563eb" 
          radius={[6, 6, 0, 0]} 
          barSize={32}
        />
      </BarChart>
    </ResponsiveContainer>
  )
}
export default GraficoBarras