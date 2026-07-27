import { Navigate, Outlet } from "react-router-dom"
import { useSession } from "../src/context/SessionContext"

const ProtectedRoute = ({ permiso, redirect }) => {
    const { cargando } = useSession()
    if (cargando) return <h2>cargando</h2>
    return permiso ? <Outlet /> : <Navigate to={redirect} replace />
}

export default ProtectedRoute