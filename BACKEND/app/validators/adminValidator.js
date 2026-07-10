const { body, validationResult } = require("express-validator");

class AdminValidator {

    createUserValidation = [

        body("name")
            .trim()
            .notEmpty()
            .withMessage("Name is required")
            .isLength({ min: 3 })
            .withMessage("Name must be at least 3 characters"),

        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Invalid email"),

        body("phone")
            .trim()
            .notEmpty()
            .withMessage("Phone number is required")
            .isLength({ min: 10, max: 10 })
            .withMessage("Phone number must be 10 digits"),

        body("department")
            .trim()
            .notEmpty()
            .withMessage("Department is required"),

        body("role")
            .trim()
            .notEmpty()
            .withMessage("Role is required")
            .isIn(["Admin", "User"])
            .withMessage("Invalid role"),

    ];

    updateUserValidation = [

        body("name")
            .optional()
            .trim()
            .isLength({ min: 3 }),

        body("email")
            .optional()
            .isEmail(),

        body("phone")
            .optional()
            .isLength({ min: 10, max: 10 }),

        body("department")
            .optional(),

        body("role")
            .optional()
            .isIn(["Admin", "User"]),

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

module.exports = new AdminValidator();