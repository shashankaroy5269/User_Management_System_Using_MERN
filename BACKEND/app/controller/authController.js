const AuthService = require("../services/AuthServices");

class AuthController {

    async login(req, res) {
        try {

            const { email, password } = req.body;

            if (!email || !password) {
                return res.status(400).json({
                    success: false,
                    message: "Email and Password are required"
                });
            }

            const data = await AuthService.login(
                email,
                password,
                req.ip
            );
            res.cookie("refreshToken", data.refreshToken, {
                httpOnly: true,
                secure: false,
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            return res.status(200).json({
                success: true,
                message: "Login Successful",
                accessToken: data.accessToken,
                user: data.user
            });

        } catch (error) {

            return res.status(401).json({
                success: false,
                message: error.message
            });

        }
    }
   async logout(req, res) {
    try {

        const refreshToken = req.cookies?.refreshToken;

        if (refreshToken) {
            await AuthService.logout(refreshToken);
        }

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/",
        });

        return res.status(200).json({
            success: true,
            message: "Logout Successful"
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error.message
        });

    }
}
    async refreshToken(req, res) {

        try {

            const token = req.cookies.refreshToken;

            const accessToken = await AuthService.refreshToken(token);

            return res.status(200).json({
                success: true,
                accessToken
            });

        } catch (error) {

            return res.status(401).json({
                success: false,
                message: error.message
            });

        }

    }

}
module.exports = new AuthController();