import { Router } from "express";
import { ProductController } from "../controllers/products.controller";
import { paginationValidator } from "../validators/pagination";
import { productFiltersValidator, productIdValidator } from "../validators/product";
import { validate } from "../middlewares/validateData";


export class ProductRoutes {
    static get router(): Router {
        const router = Router();
        const productController = new ProductController();

        router.get('/', paginationValidator, productFiltersValidator, validate, productController.getProducts);
        router.get('/:id', productIdValidator, validate, productController.getProductById);

        return router;
    }
}

