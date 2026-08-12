import React from "react"
import { useNavigate } from "react-router-dom"
import { FaFileContract, FaArrowLeft, FaShieldAlt, FaBuilding, FaLock } from "react-icons/fa"
import "./styles/TerminosPage.css"

const TerminosPage = () => {
  const navigate = useNavigate()

  return (
    <div className="terminos-page-container">
      <button className="btn-back" onClick={() => navigate("/login")}>
        <FaArrowLeft />
        <span>Volver al Login</span>
      </button>

      <div className="terminos-card">
        <div className="terminos-header">
          <div className="header-icon-badge">
            <FaFileContract />
          </div>
          <div className="header-text">
            <h1>Términos y Condiciones de Uso</h1>
            <p>Sistema Interno de Gestión Operativa — <strong>Fabertek S.A.C.</strong></p>
          </div>
        </div>

        <div className="divider"></div>

        <div className="terminos-content">
          <span className="last-updated">Última actualización: Agosto 2026</span>

          <section className="term-block">
            <div className="term-title">
              <FaShieldAlt className="term-icon" />
              <h2>1. Uso Aceptable del Sistema</h2>
            </div>
            <p>
              El sistema de gestión interna de <strong>Fabertek S.A.C.</strong> es de uso exclusivo para el personal debidamente autorizado y autenticado. Queda estrictamente prohibida la divulgación de credenciales de acceso, el ingreso no autorizado o la manipulación indebida de la información operativa y registros de producción.
            </p>
          </section>

          <section className="term-block">
            <div className="term-title">
              <FaBuilding className="term-icon" />
              <h2>2. Confidencialidad y Propiedad Intelectual</h2>
            </div>
            <p>
              Toda la información referente a las órdenes de trabajo, clientes, insumos, procesos metalmecánicos y registros de usuarios almacenados en esta plataforma constituye propiedad confidencial de Fabertek S.A.C. Su copia, distribución o alteración sin autorización previa está sujeta a las medidas disciplinarias y legales pertinentes.
            </p>
          </section>

          <section className="term-block">
            <div className="term-title">
              <FaLock className="term-icon" />
              <h2>3. Responsabilidad del Usuario y Credenciales</h2>
            </div>
            <p>
              Cada usuario es único y responsable de las acciones ejecutadas bajo sus credenciales de acceso. Es deber de cada operador mantener la exactitud de los datos registrados en sus áreas asignadas (Almacén, Habilitado, Producción, Pintado y Despacho), así como resguardar la confidencialidad de su contraseña.
            </p>
          </section>

          <section className="term-block">
            <div className="term-title">
              <FaShieldAlt className="term-icon" />
              <h2>4. Tratamiento y Protección de Datos</h2>
            </div>
            <p>
              Los datos personales y operativos registrados en esta plataforma serán utilizados únicamente para fines de identificación, asignación de tareas, trazabilidad de producción y auditoría interna de la empresa.
            </p>
          </section>
        </div>

        <div className="terminos-footer">
          <p>© {new Date().getFullYear()} Fabertek S.A.C. — Todos los derechos reservados.</p>
          <button className="btn-primary" onClick={() => navigate("/")}>
            Entendido, regresar
          </button>
        </div>
      </div>
    </div>
  )
}

export default TerminosPage