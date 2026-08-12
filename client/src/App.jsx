import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import DashboardPage from "./pages/admin/DashboardPage";
import AdminLayout from "./layouts/AdminLayout";
import { useSession } from "./context/SessionContext";
import ProtectedRoute from "./utils/ProtectedRoute";
import { useEffect, useState } from "react";
import UsuariosPage from "./pages/admin/UsuariosPage";
import MainPage from "./pages/user/MainPage";
import UserLayout from "./layouts/UserLayout";
import RegistrarMaterialPage from "./pages/user/RegistrarMaterialPage";
import EnviarMaterialPage from "./pages/user/EnviarMaterialPage";
import ActualizarEstadoPage from "./pages/user/ActualizarEstadoPage";
import ConsultarHistorialPage from "./pages/user/ConsultarHistorialPage";
import EditarUsuarioPage from "./pages/admin/EditarUsuarioPage";
import PerfilPage from "./pages/admin/PerfilPage";
import TerminosPage from "./pages/auth/TerminosPage";
import VerAlertasPage from "./pages/user/VerAlertasPage";

const App = () => {
  const { user, setUser } = useSession()

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedRoute permiso={user !== null && user.id !== "admin"} redirect="/"/>}>
          <Route element={<UserLayout/>}>
            <Route path="/home" element={<MainPage />} />
            <Route element={<ProtectedRoute permiso={user?.id !== "admin" && user?.area.nombre === "Almacén"} redirect="/home"/>}>
              <Route path="/registrar-material" element={<RegistrarMaterialPage/>}/>
            </Route>
            <Route element={<ProtectedRoute permiso={user?.id !== "admin" && user?.area.nombre !== "Despacho"} redirect="/home"/>}>
              <Route path="/enviar-material" element={<EnviarMaterialPage/>}/>
            </Route>
            <Route element={<ProtectedRoute permiso={user?.id !== "admin"} redirect="/home"/>}>
              <Route path="/actualizar-estado" element={<ActualizarEstadoPage/>}/>
            </Route>
            <Route element={<ProtectedRoute permiso={user?.id !== "admin"} redirect="/home"/>}>
              <Route path="/consultar-historial" element={<ConsultarHistorialPage/>}/>
            </Route>
            <Route element={<ProtectedRoute permiso={user?.id !== "admin"} redirect="/home"/>}>
              <Route path="/alertas" element={<VerAlertasPage/>}/>
            </Route>
          </Route>
        </Route>
        <Route element={<ProtectedRoute permiso={user?.id === "admin"} redirect="/"/>}>
          <Route path="/admin" element={<AdminLayout/>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} /> 
            <Route path="usuarios" element={<UsuariosPage />} />
            <Route path="area/:id" element={<MainPage vistaAdmin={true} />} />
            <Route path="usuarios/editar/:id" element={<EditarUsuarioPage />} />
            <Route path="perfil" element={<PerfilPage />}/>
            <Route path="alertas" element={<VerAlertasPage vistaAdmin={true} />}/>
          </Route>
        </Route>
        <Route path="/" element={<Login/>}/>
        <Route path="/terminos" element={<TerminosPage/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;