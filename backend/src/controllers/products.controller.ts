
import  type { Request, Response } from "express";
import { Op } from "sequelize";
import { Product } from "../models";

export class ProductController {
  public async getProducts(req:Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);
      const search = String(req.query.search ?? "").trim();

      const offset = (page - 1) * limit;
      const conditions = [];
      if (search) {
        conditions.push({
          [Op.or]: [
            { name: { [Op.like]: `%${search}%` } },
            { description: { [Op.like]: `%${search}%` } },
          ],
        });
      }
      if (req.query.minPrice !== undefined) {
        conditions.push({ price: { [Op.gte]: Number(req.query.minPrice) } });
      }
      if (req.query.maxPrice !== undefined) {
        conditions.push({ price: { [Op.lte]: Number(req.query.maxPrice) } });
      }

      const where = { isActive: true, [Op.and]: conditions };
      const { rows: products, count } = await Product.findAndCountAll({
        where,
        limit,
        offset,
        order: [["name", "ASC"]],
      });

      res.status(200).json({
        data: products,
        page,
        limit,
        count
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async getProductById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const product = await Product.findByPk(id);
      if (!product) {
        return res.status(404).json({ message: "product not found" });
      }
      res.status(200).json(product);
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

}
