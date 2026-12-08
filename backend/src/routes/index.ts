import { Router } from "express";
import { ProductRoutes } from "./products.routes";
import { OfferRoutes } from "./offers.routes";

export class AppRoutes {
    static get router(): Router {
        const router = Router();
        // El servidor agrega /api; aquí se registran los recursos bajo /v1.
        router.use("/v1/products", ProductRoutes.router);
        router.use("/v1/offers", OfferRoutes.router);
        
        return router;
    }
}
