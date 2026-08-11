import { createContext, useContext, useState, useEffect } from 'react';
import httpClient from '../httpClient.js';
import { useNavigate } from 'react-router-dom';

const SessionContext = createContext()

export const SessionProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem("token")
            if (!token) {
                setUser(null)
                setCargando(false)
                return
            }
            try {
                const response = await httpClient.get("http://localhost:5000/api/auth/@me", {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }
                })
                setUser(response.data)
            } catch (error) {
                console.log("Sesión expirada.")
                localStorage.removeItem("token")
                window.location.href = '/'
                
            } finally {
                setCargando(false)
                console.log(user)
            }
        }
        fetchData()
    }, [])

    return (
        <SessionContext.Provider value={{ user, setUser, cargando }}>
            {children}
        </SessionContext.Provider>
    )
}

export const useSession = () => useContext(SessionContext)
