import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";
import AdminLayout from "../../components/AdminLayout";
function Users() {

    const [users, setUsers] = useState([]);
    const [keyword, setKeyword] = useState("");

    useEffect(() => {
        getUsers();
    }, []);

    const getUsers = async () => {

        try {

            const res = await api.get("/admin/users");

            setUsers(res.data.users || res.data.data || []);

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const searchUser = async () => {

        try {

            const res = await api.get(
                `/admin/users?keyword=${keyword}`
            );

            setUsers(res.data.users || res.data.data || []);

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const deleteUser = async (id) => {

        if (!window.confirm("Delete this user?")) return;

        try {

            await api.delete(`/admin/users/${id}`);

            toast.success("User Deleted");

            getUsers();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const activateUser = async (id) => {

        try {

            await api.patch(`/admin/users/${id}/activate`);

            toast.success("User Activated");

            getUsers();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    const deactivateUser = async (id) => {

        try {

            await api.patch(`/admin/users/${id}/deactivate`);

            toast.success("User Deactivated");

            getUsers();

        } catch (error) {

            toast.error(error.response?.data?.message);

        }

    };

    return (

        <AdminLayout>

            <div className="container mt-5">

                <div className="d-flex justify-content-between mb-3">

                    <h2>Users</h2>

                    <Link
                        className="btn btn-primary"
                        to="/admin/add-user"
                    >
                        Add User
                    </Link>

                </div>

                <div className="input-group mb-3">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />

                    <button
                        className="btn btn-success"
                        onClick={searchUser}
                    >
                        Search
                    </button>

                </div>

                <table className="table table-bordered table-hover">

                    <thead>

                        <tr>

                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Department</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Action</th>

                        </tr>

                    </thead>

                    <tbody>

                        {
                            users.map((user) => (

                                <tr key={user._id}>

                                    <td>{user.name}</td>

                                    <td>{user.email}</td>

                                    <td>{user.phone}</td>

                                    <td>{user.department}</td>

                                    <td>{user.role}</td>

                                    <td>

                                        {
                                            user.status
                                                ?

                                                <span className="badge bg-success">
                                                    Active
                                                </span>

                                                :
                                                <span className="badge bg-danger">
                                                    Inactive
                                                </span>

                                        }

                                    </td>

                                    <td>

                                        <Link
                                            className="btn btn-warning btn-sm me-2"
                                            to={`/admin/edit-user/${user._id}`}
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            className="btn btn-danger btn-sm me-2"
                                            onClick={() => deleteUser(user._id)}
                                        >
                                            Delete
                                        </button>

                                        {
                                            user.status ?

                                                <button
                                                    className="btn btn-secondary btn-sm"
                                                    onClick={() => deactivateUser(user._id)}
                                                >
                                                    Deactivate
                                                </button>

                                                :

                                                <button
                                                    className="btn btn-success btn-sm"
                                                    onClick={() => activateUser(user._id)}
                                                >
                                                    Activate
                                                </button>

                                        }

                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </AdminLayout>

    );

}

export default Users;