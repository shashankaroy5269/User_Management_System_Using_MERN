import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";
function AddUser() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        role: "User",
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

            const res = await api.post(
                "/admin/users",
                formData
            );

            toast.success(res.data.message);

            navigate("/admin/users");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to create user"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <AdminLayout>

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-header">

                    <h3>Add New User</h3>

                </div>

                <div className="card-body">

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">

                            <label>Name</label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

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

                            <label>Phone</label>

                            <input
                                type="text"
                                name="phone"
                                className="form-control"
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>Department</label>

                            <input
                                type="text"
                                name="department"
                                className="form-control"
                                value={formData.department}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="mb-3">

                            <label>Role</label>

                            <select
                                name="role"
                                className="form-select"
                                value={formData.role}
                                onChange={handleChange}
                            >
                                <option value="User">User</option>
                                <option value="Admin">Admin</option>
                            </select>

                        </div>

                        <button
                            className="btn btn-primary"
                            disabled={loading}
                        >

                            {
                                loading
                                    ? "Creating..."
                                    : "Create User"
                            }

                        </button>

                    </form>

                </div>

            </div>

        </div>

        </AdminLayout>

    );

}

export default AddUser;