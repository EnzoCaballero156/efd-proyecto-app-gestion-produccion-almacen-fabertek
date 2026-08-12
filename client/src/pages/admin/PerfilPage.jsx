import React from "react"
import { useSession } from "../../context/SessionContext" // O ajusta según la ruta de tu contexto
import { FaUserShield, FaBuilding, FaEnvelope, FaKey, FaSignOutAlt, FaIndustry, FaCheckCircle } from "react-icons/fa"
import "./styles/PerfilPage.css"

const PerfilPage = () => {
  const { user } = useSession()

  return (
    <div className="perfil-page-container">
      <div className="perfil-card">
        <div className="perfil-banner">
          <div className="banner-badge">
            <FaUserShield />
            <span>Gerencia General</span>
          </div>
        </div>

        <div className="perfil-header">
          <div className="avatar-wrapper">
            <div className="avatar-circle">
              {user?.nombre ? user.nombre.charAt(0) : "A"}
            </div>
            <span className="status-badge" title="Sesión activa"></span>
          </div>

          <div className="user-title">
            <h1>AdminFabertek</h1>
            <p className="role-description">
              Administrador / Gerente de la empresa metalmecánica <strong>Fabertek</strong>
            </p>
          </div>
        </div>

        {/* Detalles del Perfil / Empresa */}
        <div className="perfil-details-grid">
          <div className="detail-item">
            <div className="detail-icon blue">
              <FaIndustry />
            </div>
            <div className="detail-text">
              <span className="label">Empresa</span>
              <span className="value">Fabertek S.A.C.</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon green">
              <FaBuilding />
            </div>
            <div className="detail-text">
              <span className="label">Área / Rol</span>
              <span className="value">Gerencia & Administración</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon purple">
              <FaEnvelope />
            </div>
            <div className="detail-text">
              <span className="label">Usuario del sistema</span>
              <span className="value">{user?.username || "admin.fabertek"}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon orange">
              <FaCheckCircle />
            </div>
            <div className="detail-text">
              <span className="label">Estado de la cuenta</span>
              <span className="value active">Activa (Superusuario)</span>
            </div>
          </div>
        </div>
        </div>
      </div>
  )
}

export default PerfilPage