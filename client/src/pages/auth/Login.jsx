import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import httpClient from "../../httpClient";
import { jwtDecode } from 'jwt-decode'
import './styles/Login.css'

const Login = () => {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [aceptaTerminos, setAceptaTerminos] = useState(false)

    const autenticar = async (e) => {
        e.preventDefault();
        try {
            const response = await httpClient.post("http://localhost:5000/api/auth/login", {
                username,
                password,
            });

            const token = response.data.token
            if (!token) return
            
            localStorage.setItem("token", token)
            const decoded = jwtDecode(token)

            if (decoded.sub === "admin") {
                window.location.href = '/admin/dashboard'
                return;
            }
            window.location.href = '/home'
        } catch (error) {
            alert("Credenciales incorrectas.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-banner">
                <div className="brand-card">
                <h1>FaberTek</h1>
                <p>Empresa metalmecánica</p>
                </div>
            </div>

            <div className="login-form-container">
                <div className="auth-card">
                <div className="avatar-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                    </svg>
                </div>

                <h2>Bienvenido</h2>
                <h1>Inicia Sesión</h1>

                <form onSubmit={autenticar}>
                    <div className="input-group">
                    <input 
                        type="text" 
                        placeholder="Em@il" 
                        value={username} 
                        onChange={e => setUsername(e.target.value)} 
                        required 
                    />
                    </div>

                    <div className="input-group">
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={e => setPassword(e.target.value)} 
                        required 
                    />
                    </div>

                    <div className="terminos-y-condiciones">
                    <input 
                        type="checkbox" 
                        id="terms"
                        defaultChecked={aceptaTerminos} 
                        onChange={e => setAceptaTerminos(e.target.checked)} 
                        required 
                    />
                    <label htmlFor="terms">Acepto los <a href="/terminos">Términos y Condiciones</a></label>
                    </div>

                    <button type="submit" className="btn-submit" disabled={!aceptaTerminos}>
                    Iniciar sesión
                    </button>
                </form>
                </div>
            </div>
        </div>
    );
};

export default Login;