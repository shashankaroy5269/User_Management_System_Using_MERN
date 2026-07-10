const express = require("express");
const router = express.Router();
const AdminController = require("../controller/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const adminValidator = require("../validators/adminValidator");


// Create User
router.post(
    "/users", authMiddleware.authenticate, roleMiddleware.authorize("Admin"),
    adminValidator.createUserValidation, adminValidator.validate, AdminController.createUser);

// Get All Users
router.get(
    "/users",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"),
    AdminController.getAllUsers);

// Search Users
router.get(
    "/users/search",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"),
    AdminController.searchUsers);

// Get User By Id
router.get(
    "/users/:id",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"),
    AdminController.getUserById);

// Update User
router.put(
    "/users/:id",
    authMiddleware.authenticate,
    roleMiddleware.authorize("Admin"),
    adminValidator.updateUserValidation, adminValidator.validate, AdminController.updateUser);

// Delete User
router.delete(
    "/users/:id",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.deleteUser);

// Activate User
router.patch(
    "/users/:id/activate",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.activateUser);

// Deactivate User
router.patch(
    "/users/:id/deactivate",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.deactivateUser);

// Reset Password
router.patch(
    "/users/:id/reset-password",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.resetPassword);

// Resend Credentials
router.post(
    "/users/:id/resend-credentials",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.resendCredentials);

router.get(
    "/dashboard",
    authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.dashboard);

module.exports = router;