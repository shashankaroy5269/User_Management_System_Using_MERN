import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";

function Profile() {

    const [loading, setLoading] = useState(false);

    const [user, setUser] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        role: "",
    });

    useEffect(() => {

        getProfile();

    }, []);

    const getProfile = async () => {

        try {

            const res = await api.get("/users/profile");

            setUser(res.data.data || res.data.user);

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const handleChange = (e) => {

        setUser({
            ...user,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setLoading(true);

            const res = await api.put(
                "/users/profile",
                user
            );

            toast.success(res.data.message);

        } catch (error) {

            toast.error(
                error.response?.data?.message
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

                        <h3>My Profile</h3>

                    </div>

                    <div className="card-body">

                        <form onSubmit={handleSubmit}>

                            <div className="text-center mb-4">

                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                    alt="Profile"
                                    width="120"
                                    className="rounded-circle"
                                />

                            </div>

                            <div className="mb-3">

                                <label>Name</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="name"
                                    value={user.name}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label>Email</label>

                                <input
                                    type="email"
                                    className="form-control"
                                    value={user.email}
                                    disabled
                                />

                            </div>

                            <div className="mb-3">

                                <label>Phone</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="phone"
                                    value={user.phone}
                                    onChange={handleChange}
                                />

                            </div>

                            <div className="mb-3">

                                <label>Department</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="department"
                                    value={user.department}
                                    onChange={handleChange}
                                    />

                            </div>

                            <div className="mb-3">

                                <label>Role</label>

                                <input
                                    type="text"
                                    className="form-control"
                                    value={user.role}
                                    disabled
                                />

                            </div>

                            <button
                                className="btn btn-primary"
                                disabled={loading}
                            >

                                {
                                    loading
                                    ?

                                    "Updating..."

                                    :

                                    "Update Profile"

                                }

                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default Profile;