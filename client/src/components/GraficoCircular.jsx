import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts"
import './styles/GraficoCircular.css'

const GraficoCircular = ({ data = [] }) => {
  const enEspera = data.filter(r => r.estado === "En espera").length
  const enProduccion = data.filter(r => r.estado === "En producción").length
  const producidos = data.filter(r => r.estado === "Producido").length

  const total = enEspera + enProduccion + producidos

  const chartData = [
    { name: "Completadas", value: producidos, color: "#51c99b" },
    { name: "En proceso", value: enProduccion, color: "#5cace2" }, 
    { name: "Pendientes", value: enEspera, color: "#1568b1" }
  ]

  return (
    <div className="chart-donut-wrapper">
      {/* Contenedor del Anillo + Texto Central */}
      <div className="donut-chart-container">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={85}
              stroke="none"
              paddingAngle={3}
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }} 
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Texto centrado exactamente en el hueco de la dona */}
        <div className="donut-center-text">
          <span className="total-number">{total}</span>
          <span className="total-label">Total</span>
        </div>
      </div>

      {/* Leyenda ordenada a la derecha */}
      <div className="chart-legend">
        {chartData.map((item, idx) => {
          const porcentaje = total > 0 ? Math.round((item.value / total) * 100) : 0
          return (
            <div className="legend-item" key={idx}>
              <div className="legend-info">
                <span className="dot" style={{ backgroundColor: item.color }}></span>
                <span className="legend-name">{item.name}</span>
              </div>
              <div className="legend-values">
                <span className="count">{item.value}</span>
                <span className="percentage">({porcentaje}%)</span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default GraficoCircular