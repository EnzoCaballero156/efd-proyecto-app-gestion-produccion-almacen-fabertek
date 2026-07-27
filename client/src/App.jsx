import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/auth/Login";
import Dashboard from "./pages/admin/Dashboard";
import AdminLayout from "./layouts/AdminLayout";
import { useSession } from "./context/SessionContext";
import ProtectedRoute from "../utils/ProtectedRoute";
import { useEffect, useState } from "react";

const App = () => {
  const { user, setUser } = useSession()

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<ProtectedRoute permiso={user?.id === "admin"} redirect="/"/>}>
          <Route path="/admin" element={<AdminLayout/>}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard/>}/> 
          </Route>
        </Route>
        <Route path="/" element={<Login/>}/>
        <Route path="/home" element={<h1>eres un user que pena</h1>}/> 
      </Routes>
    </BrowserRouter>
  );
}

export default App;