import { useEffect, useState } from "react";
import {
    FaUsers,
    FaUserCheck,
    FaUserTimes,
    FaUserShield,
    FaClock,
} from "react-icons/fa";

import api from "../../services/api";
import AdminLayout from "../../components/AdminLayout";

function Dashboard() {

    const [dashboard, setDashboard] = useState({});

    useEffect(() => {
        fetchDashboard();
    }, []);

    const fetchDashboard = async () => {

        try {

            const res = await api.get("/admin/dashboard");

            setDashboard(res.data.data);

        } catch (error) {

            console.log(error);

        }

    };

    return (

        <AdminLayout>

            <h2 className="mb-4">
                Admin Dashboard
            </h2>

            <div className="row">

                <div className="col-md-4 mb-4">

                    <div className="card shadow border-0">

                        <div className="card-body">

                            <FaUsers
                                size={40}
                                className="text-primary mb-3"
                            />

                            <h6>Total Users</h6>

                            <h2>{dashboard.totalUsers || 0}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow border-0">

                        <div className="card-body">

                            <FaUserCheck
                                size={40}
                                className="text-success mb-3"
                            />

                            <h6>Active Users</h6>

                            <h2>{dashboard.activeUsers || 0}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow border-0">

                        <div className="card-body">

                            <FaUserTimes
                                size={40}
                                className="text-danger mb-3"
                            />

                            <h6>Inactive Users</h6>

                            <h2>{dashboard.inactiveUsers || 0}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow border-0">

                        <div className="card-body">

                            <FaUserShield
                                size={40}
                                className="text-warning mb-3"
                            />

                            <h6>Total Admins</h6>

                            <h2>{dashboard.admins || 0}</h2>

                        </div>

                    </div>

                </div>

                <div className="col-md-4 mb-4">

                    <div className="card shadow border-0">

                        <div className="card-body">

                            <FaClock
                                size={40}
                                className="text-info mb-3"
                            />

                            <h6>First Login Pending</h6>

                            <h2>{dashboard.firstLoginPending || 0}</h2>

                        </div>

                    </div>

                </div>

            </div>

        </AdminLayout>

    );

}

export default Dashboard;