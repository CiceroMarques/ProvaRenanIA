import OrderService from "../service/order.js";

class OrderController {
  async list(_req, res) {
    const orders = await OrderService.list();
    res.json({ orders });
  }

  async create(req, res) {
    const order = await OrderService.create(req.body);
    res.status(201).json({ order });
  }
}

export default new OrderController();
