const AdminService = require("../services/AdminServices");

class AdminController {

    async createUser(req, res) {

        try {

            const user = await AdminService.createUser(
                req.body,
                req.user._id
            );

            return res.status(201).json({
                success: true,
                message: "User created successfully",
                data: user
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }
    async getAllUsers(req, res) {

        try {

            const result = await AdminService.getAllUsers(req.query);

            return res.status(200).json({
                success: true,
                message: "Users fetched successfully",
                ...result,
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message,
            });

        }

    }
    async getUserById(req, res) {

        try {

            const user = await AdminService.getUserById(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                data: user
            });

        } catch (error) {

            return res.status(404).json({
                success: false,
                message: error.message
            });

        }

    }
    async updateUser(req, res) {

        try {

            const user = await AdminService.updateUser(
                req.params.id,
                req.body
            );

            return res.status(200).json({
                success: true,
                message: "User updated successfully",
                data: user
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }
    async deleteUser(req, res) {

        try {

            await AdminService.deleteUser(req.params.id);

            return res.status(200).json({
                success: true,
                message: "User deleted successfully"
            });

        } catch (error) {

            return res.status(404).json({
                success: false,
                message: error.message
            });

        }

    }
    async activateUser(req, res) {

        try {

            const user = await AdminService.activateUser(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: "User activated successfully",
                data: user
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }
    async deactivateUser(req, res) {

        try {

            const user = await AdminService.deactivateUser(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: "User deactivated successfully",
                data: user
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }
    async resetPassword(req, res) {

        try {

            await AdminService.resetPassword(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: "Password reset successfully"
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }
    async resendCredentials(req, res) {

        try {

            await AdminService.resendCredentials(
                req.params.id
            );

            return res.status(200).json({
                success: true,
                message: "Credentials sent successfully"
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message
            });

        }

    }
    async searchUsers(req, res) {

        try {

            const keyword = req.query.keyword || "";

            const users = await AdminService.searchUsers(
                keyword
            );

            return res.status(200).json({
                success: true,
                count: users.length,
                data: users
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }

    }

    async dashboard(req, res) {

        try {

            const data = await AdminService.dashboard();

            return res.status(200).json({
                success: true,
                data
            });

        } catch (error) {

            return res.status(500).json({
                success: false,
                message: error.message
            });

        }

    }

}
module.exports = new AdminController();