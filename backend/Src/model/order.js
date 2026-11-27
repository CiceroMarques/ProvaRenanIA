import { randomUUID } from "node:crypto";
import { orders } from "../config/store.js";

class OrderRecord {
  constructor(values) {
    Object.assign(this, values);
  }

  toJSON() {
    return {
      id: this.id,
      items: this.items,
      totalCents: this.totalCents,
      createdAt: this.createdAt,
    };
  }
}

const Order = {
  async findAll({ order } = {}) {
    const matches = [...orders.values()];
    if (order?.[0]?.[0] === "createdAt") {
      matches.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
    return matches;
  },

  async create(values) {
    const order = new OrderRecord({
      id: randomUUID(),
      ...values,
      createdAt: new Date().toISOString(),
    });
    orders.set(order.id, order);
    return order;
  },
};

export default Order;
