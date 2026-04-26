import { Navigate, Outlet } from "react-router-dom";

export default function ProtectRoute() {
    const isAuth = localStorage.getItem("token");
    return isAuth ? <Outlet /> : <Navigate to="/login" />;
}