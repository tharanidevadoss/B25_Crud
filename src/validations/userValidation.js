const {body}=require('express-validator');

exports.userValidation=[
    body("name")
    .notEmpty()
    .withMessage("Name is required")
    .isLength({min:5})
    .withMessage("Name must be atleast 5 characters"),
     body("email")
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email format"),
     body("age")
    .notEmpty()
    .withMessage("Age is required")
    .isInt({min:18})
    .withMessage("Age must be 18 or above"),
]