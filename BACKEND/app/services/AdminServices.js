const bcrypt = require("bcryptjs");
const User = require("../models/User");
const generatePassword = require("../utils/generatePassword");

const {sendCredentialsEmail,sendResetPasswordEmail,} = require("./emailServices");

class AdminService {
    async createUser(data, adminId) {

        const {name,email, phone,department,role,} = data;

        const userExists = await User.findOne({ email });

        if (userExists) {
            throw new Error("User already exists");
        }

        const tempPassword = generatePassword();

        const hashedPassword = await bcrypt.hash(
            tempPassword,
            10
        );
        const user = await User.create({
            name,
            email,
            phone,
            department,
            role,
            password: hashedPassword,
            createdBy: adminId,
            isFirstLogin: true,
            status: true,
        });

        await sendCredentialsEmail({
            name: user.name,
            email: user.email,
            password: tempPassword,
            loginUrl: process.env.CLIENT_URL + "/login",
        });

        return user;
    }
    async getAllUsers(query) {

        const page = parseInt(query.page) || 1;
        const limit = parseInt(query.limit) || 10;
        const skip = (page - 1) * limit;

        const filter = {};

        // Search
        if (query.keyword) {
            filter.$or = [
                {
                    name: {
                        $regex: query.keyword,
                        $options: "i",
                    },
                },
                {
                    email: {
                        $regex: query.keyword,
                        $options: "i",
                    },
                },
                {
                    phone: {
                        $regex: query.keyword,
                        $options: "i",
                    },
                },
                {
                    department: {
                        $regex: query.keyword,
                        $options: "i",
                    },
                },
            ];
        }

        // Filter
        if (query.role) {
            filter.role = query.role;
        }

        if (query.department) {
            filter.department = query.department;
        }

        if (query.status !== undefined) {
            filter.status = query.status === "true";
        }

        // Sorting
        const sortField = query.sortBy || "createdAt";
        const sortOrder = query.order === "asc" ? 1 : -1;

        const users = await User.find(filter)
            .select("-password")
            .sort({ [sortField]: sortOrder })
            .skip(skip)
            .limit(limit);

        const totalUsers = await User.countDocuments(filter);

        return {
            totalUsers,
            currentPage: page,
            totalPages: Math.ceil(totalUsers / limit),
            pageSize: limit,
            users,
        };
    }
    async getUserById(id) {

        const user = await User.findById(id)
            .select("-password");

        if (!user) {
            throw new Error("User not found");
        }

        return user;
    }
    async updateUser(id, data) {

        const user = await User.findById(id);

        if (!user) {
            throw new Error("User not found");
        }

        // Check duplicate email
        if (data.email && data.email !== user.email) {

            const emailExists = await User.findOne({
                email: data.email,
                _id: { $ne: id },
            });

            if (emailExists) {
                throw new Error("Email already exists");
            }

            user.email = data.email.toLowerCase();
        }

        user.name = data.name || user.name;
        user.phone = data.phone || user.phone;
        user.department = data.department || user.department;
        user.role = data.role || user.role;

        await user.save();

        return user;

    }
    async deleteUser(id) {

        const user = await User.findById(id);

        if (!user) {
            throw new Error("User not found");
        }

        await User.findByIdAndDelete(id);

        return true;
    }
    async activateUser(id) {

        const user = await User.findById(id);

        if (!user) {
            throw new Error("User not found");
        }

        user.status = true;

        await user.save();

        return user;
    }
    async deactivateUser(id) {

        const user = await User.findById(id);

        if (!user) {
            throw new Error("User not found");
        }

        user.status = false;

        await user.save();

        return user;
    }
    async resetPassword(id) {

        const user = await User.findById(id).select("+password");

        if (!user) {
            throw new Error("User not found");
        }

        const tempPassword = generatePassword();

        const hashedPassword = await bcrypt.hash(
            tempPassword,
            10
        );

        user.password = hashedPassword;
        user.isFirstLogin = true;

        await user.save();

        await sendResetPasswordEmail({
            name: user.name,
            email: user.email,
            password: tempPassword,
            loginUrl: process.env.CLIENT_URL + "/login",
        });

        return true;
    }
    async resendCredentials(id) {

        const user = await User.findById(id).select("+password");

        if (!user) {
            throw new Error("User not found");
        }

        const tempPassword = generatePassword();

        const hashedPassword = await bcrypt.hash(
            tempPassword,
            10
        );

        user.password = hashedPassword;
        user.isFirstLogin = true;

        await user.save();

        await sendCredentialsEmail({
            name: user.name,
            email: user.email,
            password: tempPassword,
            loginUrl: process.env.CLIENT_URL + "/login",
        });

        return true;
    }
    async searchUsers(keyword) {

        const users = await User.find({
            $or: [
                {
                    name: {
                        $regex: keyword,
                        $options: "i",
                    },
                },
                {
                    email: {
                        $regex: keyword,
                        $options: "i",
                    },
                },
                {
                    phone: {
                        $regex: keyword,
                        $options: "i",
                    },
                },
                {
                    department: {
                        $regex: keyword,
                        $options: "i",
                    },
                },
            ],
        }).select("-password");

        return users;
    }

    async dashboard() {

        const totalUsers = await User.countDocuments();

        const activeUsers = await User.countDocuments({
            status: true
        });

        const inactiveUsers = await User.countDocuments({
            status: false
        });

        const admins = await User.countDocuments({
            role: "Admin"
        });

        const users = await User.countDocuments({
            role: "User"
        });

        const firstLoginPending = await User.countDocuments({
            isFirstLogin: true
        });

        return {

            totalUsers,

            activeUsers,

            inactiveUsers,

            admins,

            users,

            firstLoginPending

        };

    }
}

module.exports = new AdminService();