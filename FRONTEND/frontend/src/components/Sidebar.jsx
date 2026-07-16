import { Link, useLocation } from "react-router-dom";
import {
    FaUsers,
    FaUserPlus,
    FaHome,
    FaUserCircle,
    FaSignOutAlt,
} from "react-icons/fa";
import api from "../services/api"; 

function Sidebar() {

    const location = useLocation();

    const logout = async () => {

        try {

            await api.post("/auth/logout");

        } catch (error) {

            console.log(error);

        } finally {

            localStorage.removeItem("accessToken");
            localStorage.removeItem("user");
            window.location.href = "/login";

        }

    };

    return (

        <div
            className="bg-dark text-white"
            style={{
                width: "260px",
                minHeight: "100vh",
            }}
        >

            <h3 className="text-center py-4">
                Admin Panel
            </h3>

            <ul className="nav flex-column">

                <li className="nav-item">

                    <Link
                        className={`nav-link text-white ${
                            location.pathname === "/admin/dashboard"
                                ? "bg-primary"
                                : ""
                        }`}
                        to="/admin/dashboard"
                    >
                        <FaHome className="me-2" />
                        Dashboard
                    </Link>

                </li>

                <li className="nav-item">

                    <Link
                        className={`nav-link text-white ${
                            location.pathname === "/admin/users"
                                ? "bg-primary"
                                : ""
                        }`}
                        to="/admin/users"
                    >
                        <FaUsers className="me-2" />
                        Users
                    </Link>

                </li>

                <li className="nav-item">

                    <Link
                        className={`nav-link text-white ${
                            location.pathname === "/admin/add-user"
                                ? "bg-primary"
                                : ""
                        }`}
                        to="/admin/add-user"
                    >
                        <FaUserPlus className="me-2" />
                        Add User
                    </Link>

                </li>

                <li className="nav-item">

                    <Link
                        className="nav-link text-white"
                        to="/user/profile"
                    >
                        <FaUserCircle className="me-2" />
                        Profile
                    </Link>

                </li>

                <li className="nav-item">

                    <button
                        className="btn btn-danger w-100 mt-3"
                        onClick={logout}
                    >
                        <FaSignOutAlt className="me-2" />
                        Logout
                    </button>

                </li>

            </ul>

        </div>

    );

}

export default Sidebar;