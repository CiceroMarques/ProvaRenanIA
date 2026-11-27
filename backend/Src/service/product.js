import { randomUUID } from "node:crypto";
import Product from "../model/product.js";
import ApiError from "./api-error.js";

const categories = new Set(["lanches", "bebidas"]);

function validateProduct(values) {
  const { name, description, priceCents, category } = values ?? {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    !Number.isInteger(priceCents) ||
    priceCents < 0 ||
    !categories.has(category)
  ) {
    throw new ApiError(
      400,
      "Informe nome, descrição, preço inteiro em centavos e categoria válida (lanches ou bebidas).",
    );
  }

  return {
    name: name.trim(),
    description: description.trim(),
    priceCents,
    category,
  };
}

class ProductService {
  async list(category) {
    if (category && !categories.has(category)) {
      throw new ApiError(400, "Categoria inválida.");
    }

    return Product.findAll({
      ...(category ? { where: { category } } : {}),
      order: [["name", "ASC"]],
    });
  }

  async findById(id) {
    const product = await Product.findByPk(id);
    if (!product) throw new ApiError(404, "Produto não encontrado.");
    return product;
  }

  async create(values) {
    const product = validateProduct(values);
    if (values.id !== undefined && (typeof values.id !== "string" || !values.id.trim())) {
      throw new ApiError(400, "O identificador do produto deve ser um texto não vazio.");
    }

    const id = typeof values.id === "string" && values.id.trim() ? values.id.trim() : randomUUID();

    if (id.length > 80) throw new ApiError(400, "O identificador do produto é muito longo.");
    if (await Product.findByPk(id)) {
      throw new ApiError(409, "Já existe um produto com esse identificador.");
    }

    return Product.create({ id, ...product });
  }

  async update(id, values) {
    const product = await this.findById(id);
    await product.update(validateProduct(values));
    return product;
  }

  async delete(id) {
    const product = await this.findById(id);
    await product.destroy();
  }
}

export default new ProductService();
