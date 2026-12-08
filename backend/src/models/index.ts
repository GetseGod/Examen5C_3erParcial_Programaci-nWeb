import Product from "./Product";
import Category from "./Category";
// Exporta Offer para que Sequelize la cargue antes de sincronizar la base de datos.
import Offer from "./Offer";

Category.hasMany(Product, { foreignKey: "categoryId", as: "products" });
Product.belongsTo(Category, { foreignKey: "categoryId", as: "category" });

 
export {Product, Category, Offer};