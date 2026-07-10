import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import ChangePassword from "../pages/auth/ChangePassword";
import Dashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import AddUser from "../pages/admin/AddUser";
import EditUser from "../pages/admin/EditUser";
import UserDashboard from "../pages/user/UserDashboard";
import Profile from "../pages/user/Profile";
import ProtectedRoute from "../components/ProtectedRoute";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                 {/* Public Routes  */}

                <Route path="/" element={<Login />} />

                <Route path="/login" element={<Login />} />

                <Route
                    path="/change-password"
                    element={
                        <ProtectedRoute>
                            <ChangePassword />
                        </ProtectedRoute>
                    }
                />

                {/* Admin Routes */}

                <Route
                    path="/admin/dashboard"
                    element={
                        <ProtectedRoute role="Admin">
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <ProtectedRoute role="Admin">
                            <Users />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/add-user"
                    element={
                        <ProtectedRoute role="Admin">
                            <AddUser />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/admin/edit-user/:id"
                    element={
                        <ProtectedRoute role="Admin">
                            <EditUser />
                        </ProtectedRoute>
                    }
                />

                {/* User Routes */}

                <Route
                    path="/user/dashboard"
                    element={
                        <ProtectedRoute role="User">
                            <UserDashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/user/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;