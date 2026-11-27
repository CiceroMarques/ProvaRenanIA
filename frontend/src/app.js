import express from "express";
import orderRouter from "./router/order.js";
import productRouter from "./router/product.js";
import ApiError from "./service/api-error.js";

const allowedOrigins = (process.env.FRONTEND_ORIGIN ?? "http://localhost:8080")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }

  if (req.method === "OPTIONS") return res.status(204).end();
  next();
});

app.use(express.json({ limit: "1mb" }));
app.use("/api/products", productRouter);
app.use("/api/orders", orderRouter);

app.use("/api", (_req, res) => {
  res.status(404).json({ message: "Rota não encontrada." });
});

app.use((error, _req, res, _next) => {
  if (error instanceof ApiError) {
    return res.status(error.status).json({ message: error.message });
  }

  if (error?.type === "entity.parse.failed") {
    return res.status(400).json({ message: "O corpo da requisição deve conter JSON válido." });
  }

  console.error(error);
  return res.status(500).json({ message: "Erro interno do servidor." });
});

export default app;
