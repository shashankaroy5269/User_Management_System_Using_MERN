 const bcrypt = require("bcryptjs");

const User = require("../models/User");

class UserService {
 async getProfile(userId) {

        const user = await User.findById(userId)
            .select("-password");

        if (!user) {
            throw new Error("User not found");
        }

        return user;

    }
 async updateProfile(userId, data) {

        const user = await User.findById(userId);

        if (!user) {
            throw new Error("User not found");
        }

        user.name = data.name || user.name;
        user.phone = data.phone || user.phone;
        user.department = data.department || user.department;

        await user.save();

        return user;

    }
 async updatePassword(userId, oldPassword, newPassword) {

        const user = await User.findById(userId)
            .select("+password");

        if (!user) {
            throw new Error("User not found");
        }

        const isMatch = await bcrypt.compare(
            oldPassword,
            user.password
        );

        if (!isMatch) {
            throw new Error("Old password is incorrect");
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        user.password = hashedPassword;
        user.isFirstLogin = false;

        await user.save();

        return true;

    }
 }

module.exports = new UserService();