import ProductService from "../service/product.js";

class ProductController {
  async list(req, res) {
    const products = await ProductService.list(req.query.category);
    res.json({ products });
  }

  async findById(req, res) {
    const product = await ProductService.findById(req.params.id);
    res.json({ product });
  }

  async create(req, res) {
    const product = await ProductService.create(req.body);
    res.status(201).json({ product });
  }

  async update(req, res) {
    const product = await ProductService.update(req.params.id, req.body);
    res.json({ product });
  }

  async delete(req, res) {
    await ProductService.delete(req.params.id);
    res.status(204).end();
  }
}

export default new ProductController();
