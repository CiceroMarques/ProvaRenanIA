import { products } from "../config/store.js";

class ProductRecord {
  constructor(values) {
    Object.assign(this, values);
  }

  async update(values) {
    Object.assign(this, values);
    return this;
  }

  async destroy() {
    products.delete(this.id);
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      description: this.description,
      priceCents: this.priceCents,
      category: this.category,
    };
  }
}

const Product = {
  async findAll({ where, order } = {}) {
    let matches = [...products.values()];

    if (Array.isArray(where?.id)) {
      const ids = new Set(where.id);
      matches = matches.filter((product) => ids.has(product.id));
    } else if (where?.id) {
      matches = matches.filter((product) => product.id === where.id);
    }

    if (where?.category) {
      matches = matches.filter((product) => product.category === where.category);
    }

    if (order?.[0]?.[0] === "name") {
      matches.sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    }

    return matches;
  },

  async findByPk(id) {
    return products.get(id) ?? null;
  },

  async create(values) {
    const product = new ProductRecord(values);
    products.set(product.id, product);
    return product;
  },

  async bulkCreate(values, { ignoreDuplicates = false } = {}) {
    const created = [];
    for (const value of values) {
      if (ignoreDuplicates && products.has(value.id)) continue;
      created.push(await this.create(value));
    }
    return created;
  },
};

export default Product;
