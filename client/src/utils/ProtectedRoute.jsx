import { Navigate, Outlet } from "react-router-dom"
import { useSession } from "../context/SessionContext.jsx"
import './styles/ProtectedRoute.css'

const ProtectedRoute = ({ permiso, redirect }) => {
    const { cargando } = useSession()
    if (cargando) {
        return (
            <div className="loading-screen">
                <div className="spinner"></div>
                <p>Cargando sesión...</p>
            </div>
        )
    }
    return permiso ? <Outlet /> : <Navigate to={redirect} replace />
}

export default ProtectedRoute