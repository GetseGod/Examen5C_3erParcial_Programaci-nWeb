import type { Request, Response } from "express"
import { UniqueConstraintError } from "sequelize"
import { Offer } from "../models"
import { generateSixDigitCode } from "../utils/generateCode.util"

type CodeGenerator = () => string

export class OfferController {
    constructor(private readonly codeGenerator: CodeGenerator) {}

    public getOffers = async (_req: Request, res: Response) => {
        try {
            const offers = await Offer.findAll({
                where: { isUsed: false },
                attributes: ["id", "name", "code", "discountPercentage", "isUsed"],
                order: [["id", "ASC"]]
            })

            return res.status(200).json(offers)
        } catch (er) {
            console.log("internal server error" + String(er))
            return res.status(500).json({ message: "internal server error" })
        }
    }

    public createOffer = async (req: Request, res: Response) => {
        try {
            const offer = await Offer.create({
                name: req.body.name.trim(),
                code: this.codeGenerator(),
                discountPercentage: req.body.discountPercentage,
                isUsed: false
            })

            return res.status(201).json({
                id: offer.id,
                name: offer.name,
                code: offer.code,
                discountPercentage: offer.discountPercentage,
                isUsed: offer.isUsed
            })
        } catch (er) {
            console.log("internal server error" + String(er))
            if (er instanceof UniqueConstraintError) {
                return res.status(409).json({ message: "offer code already exists" })
            }

            return res.status(500).json({ message: "internal server error" })
        }
    }
}
