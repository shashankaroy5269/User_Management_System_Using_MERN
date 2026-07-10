const { body, validationResult } = require("express-validator");

class UserValidator {

    updateProfileValidation = [

        body("name")
            .optional()
            .trim()
            .isLength({ min: 3 }),

        body("phone")
            .optional()
            .isLength({ min: 10, max: 10 }),

        body("department")
            .optional(),

    ];

    updatePasswordValidation = [

        body("oldPassword")
            .notEmpty()
            .withMessage("Old password is required"),

        body("newPassword")
            .notEmpty()
            .withMessage("New password is required")
            .isLength({ min: 8 })
            .withMessage("Password must be at least 8 characters")
            .matches(/[A-Z]/)
            .withMessage("Must contain one uppercase letter")
            .matches(/[a-z]/)
            .withMessage("Must contain one lowercase letter")
            .matches(/[0-9]/)
            .withMessage("Must contain one number")
            .matches(/[!@#$%^&*]/)
            .withMessage("Must contain one special character"),

    ];

    validate = (req, res, next) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {

            return res.status(422).json({
                success: false,
                errors: errors.array(),
            });

        }

        next();

    };

}

module.exports = new UserValidator();