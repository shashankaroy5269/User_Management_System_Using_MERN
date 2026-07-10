import { Navigate, useLocation } from "react-router-dom";

function ProtectedRoute({ children, role }) {

    const token = localStorage.getItem("accessToken");
    const user = JSON.parse(localStorage.getItem("user"));
    const location = useLocation();

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (role && user.role !== role) {
        return <Navigate to="/login" replace />;
    }

    if (
        user?.isFirstLogin &&
        location.pathname !== "/change-password"
    ) {
        return <Navigate to="/change-password" replace />;
    }

    return children;
}

export default ProtectedRoute;