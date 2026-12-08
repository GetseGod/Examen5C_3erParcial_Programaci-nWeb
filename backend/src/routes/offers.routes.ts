import { Router } from "express"
import { OfferController } from "../controllers/offers.controller"
import { validate } from "../middlewares/validateData"
import { createOfferValidator } from "../validators/offer"
import { generateSixDigitCode } from "../utils/generateCode.util"

export class OfferRoutes {
    static get router(): Router {
        const router = Router()
        // Inyecta el generador para mantenerlo sustituible en pruebas.
        const offerController = new OfferController(generateSixDigitCode)

        router.get("/", offerController.getOffers)
        router.post("/", createOfferValidator, validate, offerController.createOffer)

        return router
    }
}
