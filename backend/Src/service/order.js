import Order from "../model/order.js";
import Product from "../model/product.js";
import ApiError from "./api-error.js";

class OrderService {
  async list() {
    return Order.findAll({ order: [["createdAt", "DESC"]] });
  }

  async create(values) {
    if (!Array.isArray(values?.items) || values.items.length === 0) {
      throw new ApiError(400, "O pedido precisa conter pelo menos um produto.");
    }

    const quantities = new Map();
    for (const item of values.items) {
      if (
        typeof item?.productId !== "string" ||
        !item.productId ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 99
      ) {
        throw new ApiError(
          400,
          "Cada item deve informar um produto e uma quantidade entre 1 e 99.",
        );
      }

      const quantity = (quantities.get(item.productId) ?? 0) + item.quantity;
      if (quantity > 99) {
        throw new ApiError(400, "A quantidade máxima por produto é 99.");
      }
      quantities.set(item.productId, quantity);
    }

    const products = await Product.findAll({ where: { id: [...quantities.keys()] } });
    const productById = new Map(products.map((product) => [product.id, product]));

    if (productById.size !== quantities.size) {
      throw new ApiError(404, "Um ou mais produtos do pedido não foram encontrados.");
    }

    const items = [...quantities].map(([productId, quantity]) => {
      const product = productById.get(productId);
      return {
        productId,
        name: product.name,
        category: product.category,
        priceCents: product.priceCents,
        quantity,
        subtotalCents: product.priceCents * quantity,
      };
    });

    const totalCents = items.reduce((total, item) => total + item.subtotalCents, 0);
    return Order.create({ items, totalCents });
  }
}

export default new OrderService();
