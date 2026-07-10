import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";

function Login() {


    const navigate = useNavigate();
    const [loginType, setLoginType] = useState("Admin");
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await api.post("/auth/login", formData);

            if (
                loginType === "Admin" &&
                res.data.user.role !== "Admin"
            ) {
                toast.error("This is not an Admin account");
                return;
            }

            if (
                loginType === "User" &&
                res.data.user.role !== "User"
            ) {
                toast.error("This is not a User account");
                return;
            }

            localStorage.setItem(
                "accessToken",
                res.data.accessToken
            );

            localStorage.setItem(
                "user",
                JSON.stringify(res.data.user)
            );

            toast.success(res.data.message);

            if (res.data.user.isFirstLogin) {

                navigate("/change-password");

            } else if (res.data.user.role === "Admin") {

                navigate("/admin/dashboard");

            } else {

                navigate("/user/dashboard");

            }

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Login Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="container vh-100 d-flex justify-content-center align-items-center">

            <div className="col-md-5">

                <div className="card shadow">

                    <div className="card-header text-center">

                        <h3>{loginType} Login</h3>

                    </div>

                    <div className="card-body">

                        <div className="d-flex mb-4">

                            <button
                                type="button"
                                className={`btn w-50 me-2 ${loginType === "Admin"
                                    ? "btn-primary"
                                    : "btn-outline-primary"
                                    }`}
                                onClick={() => setLoginType("Admin")}
                            >
                                Admin
                            </button>

                            <button
                                type="button"
                                className={`btn w-50 ${loginType === "User"
                                    ? "btn-success"
                                    : "btn-outline-success"
                                    }`}
                                onClick={() => setLoginType("User")}
                            >
                                User
                            </button>

                        </div>

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">
                                <label>Password</label>

                                <div className="input-group">

                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="form-control"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        <i className={showPassword ? "bi bi-eye-slash-fill" : "bi bi-eye-fill"}></i>
                                    </button>

                                </div>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100"
                                disabled={loading}
                            >

                                {loading ? "Logging..." : "Login"}

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default Login;