import { Router } from "express";
import { ProductRoutes } from "./products.routes";
import { OfferRoutes } from "./offers.routes";

export class AppRoutes {
    static get router(): Router {
        const router = Router();
        router.use("/v1/products", ProductRoutes.router);
        router.use("/v1/offers", OfferRoutes.router);
        
        return router;
    }
}
