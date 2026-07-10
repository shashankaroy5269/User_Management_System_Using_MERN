const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const RefreshToken = require("../models/RefreshToken");
const generateAccessToken = require("../utils/generateAccessToken");
const generateRefreshToken = require("../utils/generateRefreshToken");

class AuthService {

    async login(email, password, ipAddress) {

        const user = await User.findOne({
            email: email.toLowerCase()
        }).select("+password");

        if (!user) {
            throw new Error("Invalid email or password");
        }

        if (!user.status) {
            throw new Error("Your account has been deactivated");
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            throw new Error("Invalid email or password");
        }

        const accessToken =
            generateAccessToken.generate(user);

        const refreshToken =
            generateRefreshToken.generate(user);
        await RefreshToken.create({
            user: user._id,
            token: refreshToken,
            expiresAt: new Date(
                Date.now() + 7 * 24 * 60 * 60 * 1000
            ),
            createdByIp: ipAddress,
        });

        return {
            accessToken,
            refreshToken,

            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                department: user.department,
                role: user.role,
                status: user.status,
                isFirstLogin: user.isFirstLogin,
            },
        };
    }
    async logout(refreshToken) {

        if (!refreshToken) {
            throw new Error("Refresh token not found");
        }

        await RefreshToken.findOneAndDelete({
            token: refreshToken,
        });

        return true;
    }
    async refreshToken(refreshToken) {

        if (!refreshToken) {
            throw new Error("Refresh token is required");
        }

        const tokenDoc = await RefreshToken.findOne({
            token: refreshToken,
        });

        if (!tokenDoc) {
            throw new Error("Invalid refresh token");
        }

        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET
        );

        const user = await User.findById(decoded.id);

        if (!user) {
            throw new Error("User not found");
        }

        return generateAccessToken.generate(user);
    }

}
module.exports = new AuthService();