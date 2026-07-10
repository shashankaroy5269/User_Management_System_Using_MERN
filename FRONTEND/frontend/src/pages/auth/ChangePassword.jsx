import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function ChangePassword() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        oldPassword: "",
        newPassword: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setErrors({
            ...errors,
            [e.target.name]: [],
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setErrors({});

        try {

            setLoading(true);

            const res = await api.put(
                "/users/update-password",
                formData
            );

            alert(res.data.message);

            const user = JSON.parse(localStorage.getItem("user"));

            user.isFirstLogin = false;

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            if (user.role === "Admin") {

                navigate("/admin/dashboard");

            } else {

                navigate("/user/dashboard");

            }

        } catch (error) {

            if (error.response?.data?.errors) {

                const validationErrors = {};

                error.response.data.errors.forEach((err) => {

                    if (!validationErrors[err.path]) {

                        validationErrors[err.path] = [];

                    }

                    validationErrors[err.path].push(err.msg);

                });

                setErrors(validationErrors);

            } else {

                alert(
                    error.response?.data?.message ||
                    "Password update failed"
                );

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow">

                        <div className="card-header text-center">

                            <h3>Change Password</h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSubmit}>

                                <div className="mb-3">

                                    <label>Old Password</label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="oldPassword"
                                        value={formData.oldPassword}
                                        onChange={handleChange}
                                    />

                                    {
                                        errors.oldPassword?.map((msg, index) => (
                                            <small
                                                key={index}
                                                className="text-danger d-block"
                                            >
                                                {msg}
                                            </small>
                                        ))
                                    }

                                </div>

                                <div className="mb-3">

                                    <label>New Password</label>

                                    <input
                                        type="password"
                                        className="form-control"
                                        name="newPassword"
                                        value={formData.newPassword}
                                        onChange={handleChange}
                                    />

                                    {
                                        errors.newPassword?.map((msg, index) => (
                                            <small
                                                key={index}
                                                className="text-danger d-block"
                                            >
                                                {msg}
                                            </small>
                                        ))
                                    }

                                </div>

                                <button
                                    type="submit"
                                    className="btn btn-primary w-100"
                                    disabled={loading}
                                >
                                    {
                                        loading
                                            ? "Updating..."
                                            : "Update Password"
                                    }
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ChangePassword;