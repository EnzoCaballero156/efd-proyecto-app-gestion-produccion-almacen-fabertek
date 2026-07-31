import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import { useSession } from "../context/SessionContext";
import httpClient from "../httpClient";

const UserLayout = () => {
    const { user, setUser } = useSession()
    
    const logOut = async () => {
        try {
            await httpClient.post('http://localhost:5000/api/auth/logout')
            window.location.href = '/'
        } catch (error) {
            console.log("No se pudo cerrar sesión.")
        }
    }

    return (
        <div className="user">
            <h1>Área de {user.area.nombre}</h1>
            <button onClick={logOut}>Cerrar sesión</button>
            <Outlet />
        </div>
    )
}

export default UserLayout