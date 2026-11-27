import { DataTypes } from "sequelize";
import { db } from "../config/database.js";

const Order = db.define("Order", {
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4,
  },
  items: {
    type: DataTypes.JSONB,
    allowNull: false,
  },
  totalCents: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 0 },
  },
});

export default Order;
