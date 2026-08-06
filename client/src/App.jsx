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

const App = () => {
  const { user, setUser } = useSession()

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedRoute permiso={user?.id !== "admin"} redirect="/"/>}>
          <Route element={<UserLayout/>}>
            <Route path="/home" element={<MainPage />} />
            <Route element={<ProtectedRoute permiso={user?.id !== "admin" && user?.area.nombre === "Almacén"} redirect="/home"/>}>
              <Route path="/registrar-material" element={<RegistrarMaterialPage/>}/>
            </Route>
          </Route>
        </Route>
        <Route element={<ProtectedRoute permiso={user?.id === "admin"} redirect="/"/>}>
          <Route path="/admin" element={<AdminLayout/>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} /> 
            <Route path="usuarios" element={<UsuariosPage />} />
          </Route>
        </Route>
        <Route path="/" element={<Login/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;