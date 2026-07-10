import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import api from "../../services/api";


function UserDashboard() {

    const [user, setUser] = useState({});

    useEffect(() => {
        getProfile();
    }, []);

    const getProfile = async () => {

        try {

            const res = await api.get("/users/profile");

            setUser(res.data.data || res.data.user);

        } catch (error) {

            toast.error(
                error.response?.data?.message
            );

        }

    };

    const logout = () => {

        localStorage.clear();

        window.location.href = "/login";

    };

    return (



        <div className="container">

            <h2 className="mb-4">
                User Dashboard
            </h2>

            <div className="card shadow">

                <div className="card-body">

                    <h4>
                        Welcome,
                        {" "}
                        {user.name}
                    </h4>

                    <hr />

                    <p>

                        <strong>Email :</strong>

                        {" "}

                        {user.email}

                    </p>

                    <p>

                        <strong>Phone :</strong>

                        {" "}

                        {user.phone}

                    </p>

                    <p>

                        <strong>Department :</strong>

                        {" "}

                        {user.department}

                    </p>

                    <p>

                        <strong>Role :</strong>

                        {" "}

                        {user.role}

                    </p>

                    <p>

                        <strong>Status :</strong>

                        {

                            user.status

                                ?

                                <span className="badge bg-success ms-2">

                                    Active

                                </span>

                                :

                                <span className="badge bg-danger ms-2">

                                    Inactive

                                </span>

                        }

                    </p>

                    <div className="mt-4">

                        <Link
                            className="btn btn-primary me-2"
                            to="/user/profile"
                        >
                            My Profile
                        </Link>

                        <Link
                            className="btn btn-warning me-2"
                            to="/change-password"
                        >
                            Change Password
                        </Link>

                        <button
                            className="btn btn-danger"
                            onClick={logout}
                        >
                            Logout
                        </button>

                    </div>

                </div>

            </div>

        </div>



    );

}

export default UserDashboard;