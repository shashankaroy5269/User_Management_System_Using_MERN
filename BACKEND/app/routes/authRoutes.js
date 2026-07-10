const express = require("express");
const router = express.Router();
const AuthController = require("../controller/authController");
const authMiddleware = require("../middleware/authMiddleware");
const authValidator = require("../validators/authvalidator");

// Login
router.post("/login", authValidator.loginValidation, authValidator.validate, AuthController.login);

// Refresh Access Token
router.post("/refresh-token", AuthController.refreshToken);

// Logout
router.post("/logout", authMiddleware.authenticate, AuthController.logout);

module.exports = router;