import { param, query } from "express-validator";

export const productIdValidator = param('id').isInt({ min: 1 }).withMessage('invalid product id');

export const productFiltersValidator = [
    query('search').optional().isString().isLength({ max: 100 }).withMessage('search must be up to 100 characters'),
    query('minPrice').optional().isFloat({ min: 0 }).withMessage('invalid minimum price'),
    query('maxPrice').optional().isFloat({ min: 0 }).withMessage('invalid maximum price'),
    query('maxPrice').custom((value, { req }) => {
        const minPrice = req.query?.minPrice;
        if (value === undefined || minPrice === undefined) return true;
        return Number(value) >= Number(minPrice);
    }).withMessage('maximum price must be greater than or equal to minimum price'),
];
