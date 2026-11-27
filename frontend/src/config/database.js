import { Sequelize } from "sequelize";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL não definida. Configure a conexão do PostgreSQL no arquivo .env.");
}

export const db = new Sequelize(databaseUrl, {
  dialect: "postgres",
  logging: false,
  ...(process.env.DATABASE_SSL === "true"
    ? { dialectOptions: { ssl: { require: true, rejectUnauthorized: true } } }
    : {}),
});
