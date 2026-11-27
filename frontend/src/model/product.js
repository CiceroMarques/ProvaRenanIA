import { DataTypes } from "sequelize";
import { db } from "../config/database.js";

const Product = db.define("Product", {
  id: {
    type: DataTypes.STRING(80),
    primaryKey: true,
    allowNull: false,
  },
  name: {
    type: DataTypes.STRING(120),
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  priceCents: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 0 },
  },
  category: {
    type: DataTypes.ENUM("lanches", "bebidas"),
    allowNull: false,
  },
});

export default Product;
