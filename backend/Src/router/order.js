import express from "express";
import OrderController from "../controller/order.js";

const router = express.Router();

router.get("/", OrderController.list);
router.post("/", OrderController.create);

export default router;
