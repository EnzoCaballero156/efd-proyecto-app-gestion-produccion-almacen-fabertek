import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import httpClient from "../../httpClient";
import { jwtDecode } from 'jwt-decode'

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
        <div className="auth-page">
            <h1>Fabertek</h1>
            <h3>Empresa metalmecánica</h3>
            <hr />
            <h2>Bienvenido</h2>
            <h1>Inicia sesión</h1>
            <form onSubmit={autenticar}>
                <label>Username</label>
                <input type="username" value={username} onChange={e => setUsername(e.target.value)} required />
                <label>Contraseña</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                <div className="terminos-y-condiciones">
                    <input type="checkbox" defaultChecked={aceptaTerminos} onChange={e => setAceptaTerminos(e.target.checked)} required />
                    <label>Acepto los <a href="/">Términos y condiciones</a></label>
                </div>
                <div className="auth-button">   
                    <button type="submit" disabled={!aceptaTerminos}>Iniciar sesión</button>
                </div>
            </form>
        </div>
    );
};

export default Login;