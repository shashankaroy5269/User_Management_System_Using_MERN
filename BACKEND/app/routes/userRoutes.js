const express = require("express");
const router = express.Router();
const UserController = require("../controller/userController");
const authMiddleware = require("../middleware/authMiddleware");
const userValidator = require("../validators/userValidator");

router.get("/profile", authMiddleware.authenticate, UserController.getProfile);
router.put("/profile", authMiddleware.authenticate, userValidator.updateProfileValidation,userValidator.validate, UserController.updateProfile);
router.put("/update-password",authMiddleware.authenticate,userValidator.updatePasswordValidation, userValidator.validate, UserController.updatePassword);

module.exports = router;