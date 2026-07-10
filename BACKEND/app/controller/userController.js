const UserService = require("../services/UserServices");

class UserController {
    async getProfile(req, res) {

        try {

            const user = await UserService.getProfile(
                req.user._id
            );

            return res.status(200).json({
                success: true,
                data: user,
            });

        } catch (error) {

            return res.status(404).json({
                success: false,
                message: error.message,
            });

        }

    }
    async updateProfile(req, res) {

        try {

            const user = await UserService.updateProfile(
                req.user._id,
                req.body
            );

            return res.status(200).json({
                success: true,
                message: "Profile updated successfully",
                data: user,
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });

        }

    }
    async updatePassword(req, res) {

        try {

            const { oldPassword, newPassword } = req.body;

            if (!oldPassword || !newPassword) {

                return res.status(400).json({
                    success: false,
                    message: "Old password and new password are required",
                });

            }

            await UserService.updatePassword(
                req.user._id,
                oldPassword,
                newPassword
            );

            return res.status(200).json({
                success: true,
                message: "Password updated successfully",
            });

        } catch (error) {

            return res.status(400).json({
                success: false,
                message: error.message,
            });

        }

    }
}

module.exports = new UserController();