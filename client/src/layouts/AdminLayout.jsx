import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { Outlet, useNavigate } from "react-router-dom";
import { useSession } from "../context/SessionContext";

const AdminLayout = () => {
    return (
        <div className="admin">
            <Navbar />
            <Outlet />
        </div>
    )
}

export default AdminLayout