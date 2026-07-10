const { body, validationResult } = require("express-validator");

class AuthValidator {

    loginValidation = [

        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Invalid email"),

        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required"),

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

module.exports = new AuthValidator();