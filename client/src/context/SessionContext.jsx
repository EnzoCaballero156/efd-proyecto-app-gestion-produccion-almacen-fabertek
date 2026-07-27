import { createContext, useContext, useState, useEffect } from 'react';
import httpClient from '../httpClient.js';

const SessionContext = createContext()

export const SessionProvider = ({ children }) => {
    const [user, setUser] = useState(null)
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await httpClient.get("http://localhost:5000/api/auth/@me")
                setUser(response.data)
            } catch (error) {
                console.log("No autenticado.")
            } finally {
                setCargando(false)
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
