import express from "express";
import ProductController from "../controller/product.js";

const router = express.Router();

router.get("/", ProductController.list);
router.get("/:id", ProductController.findById);
router.post("/", ProductController.create);
router.put("/:id", ProductController.update);
router.delete("/:id", ProductController.delete);

export default router;
