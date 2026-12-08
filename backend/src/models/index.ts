import Product from "./Product";
import Category from "./Category";
import Offer from "./Offer";

Category.hasMany(Product, { foreignKey: "categoryId", as: "products" });
Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

 
export {Product, Category, Offer};