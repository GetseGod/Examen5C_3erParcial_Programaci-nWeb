import { body } from "express-validator"

// Valida los campos del POST: nombre recortado y descuento entero entre 1 y 100.
export const createOfferValidator = [
    body("name")
        .isString().withMessage("name must be a string").bail()
        .trim()
        .notEmpty().withMessage("name is required").bail()
        .isLength({ min: 1, max: 255 }).withMessage("name must be between 1 and 255 characters"),
    body("discountPercentage")
        .not().isArray().withMessage("discountPercentage must be an integer").bail()
        .isInt({ min: 1, max: 100 }).withMessage("discountPercentage must be an integer between 1 and 100")
]
