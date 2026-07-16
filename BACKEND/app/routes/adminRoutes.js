const express = require("express");
const router = express.Router();
const AdminController = require("../controller/adminController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const adminValidator = require("../validators/adminValidator");



router.post("/users", authMiddleware.authenticate, roleMiddleware.authorize("Admin"),adminValidator.createUserValidation, adminValidator.validate, AdminController.createUser);
router.get("/users",authMiddleware.authenticate, roleMiddleware.authorize("Admin"),AdminController.getAllUsers);
router.get("/users/search",authMiddleware.authenticate, roleMiddleware.authorize("Admin"),AdminController.searchUsers);
router.get("/users/:id",authMiddleware.authenticate, roleMiddleware.authorize("Admin"),AdminController.getUserById);
router.put("/users/:id",authMiddleware.authenticate,roleMiddleware.authorize("Admin"),adminValidator.updateUserValidation, adminValidator.validate, AdminController.updateUser);
router.delete("/users/:id",authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.deleteUser);
router.patch("/users/:id/activate",authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.activateUser);
router.patch("/users/:id/deactivate",authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.deactivateUser);
router.patch("/users/:id/reset-password",authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.resetPassword);
router.post("/users/:id/resend-credentials",authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.resendCredentials);
router.get("/dashboard", authMiddleware.authenticate, roleMiddleware.authorize("Admin"), AdminController.dashboard);

module.exports = router;