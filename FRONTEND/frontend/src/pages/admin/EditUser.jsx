import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";

function EditUser() {

    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        role: "",
        status: true,
    });

    useEffect(() => {

        getUser();

    }, []);

    const getUser = async () => {

        try {

            const res = await api.get(`/admin/users/${id}`);

            const user = res.data.data || res.data.user;

            setFormData({
                name: user.name,
                email: user.email,
                phone: user.phone,
                department: user.department,
                role: user.role,
                status: user.status,
            });

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Failed to load user"
            );

        }

    };

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]:
                name === "status"
                    ? value === "true"
                    : value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await api.put(
                `/admin/users/${id}`,
                formData
            );

            toast.success(res.data.message);

            navigate("/admin/users");

        } catch (error) {

            toast.error(
                error.response?.data?.message ||
                "Update Failed"
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <AdminLayout>

            <div className="container">

                <div className="card shadow">

                    <div className="card-header">

                        <h3>Edit User</h3>

                    </div>

                    <div className="card-body">

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label>Name</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label>Phone</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label>Department</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="department"
                                    value={formData.department}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label>Role</label>

                                <select
                                    className="form-select"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                >

                                    <option value="Admin">
                                        Admin
                                    </option>

                                    <option value="User">
                                        User
                                    </option>

                                </select>

                            </div>

                            <div className="mb-3">

                                <label>Status</label>

                                <select
                                    className="form-select"
                                    name="status"
                                    value={formData.status}
                                    onChange={handleChange}
                                >

                                    <option value={true}>
                                        Active
                                    </option>

                                    <option value={false}>
                                        Inactive
                                    </option>

                                </select>

                            </div>

                            <button
                                className="btn btn-success"
                                disabled={loading}
                            >

                                {
                                    loading
                                        ?

                                        "Updating..."

                                        :

                                        "Update User"

                                }

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default EditUser;