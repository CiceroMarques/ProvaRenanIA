import { randomUUID } from "node:crypto";
import { after, before, test } from "node:test";
import assert from "node:assert/strict";

process.env.DATABASE_URL ??= "postgres://test:test@127.0.0.1:5432/menu_mingle_moment_test";

const [{ default: app }, { default: Product }, { default: Order }] = await Promise.all([
  import("../Src/app.js"),
  import("../Src/model/product.js"),
  import("../Src/model/order.js"),
]);

const products = new Map();
const orders = [];
const originals = {
  productFindAll: Product.findAll,
  productFindByPk: Product.findByPk,
  productCreate: Product.create,
  orderFindAll: Order.findAll,
  orderCreate: Order.create,
};
let server;
let baseUrl;

function record(values, store) {
  return {
    ...values,
    async update(changes) {
      Object.assign(this, changes);
      return this;
    },
    async destroy() {
      store.delete(this.id);
    },
    toJSON() {
      return { ...this };
    },
  };
}

before(async () => {
  products.set(
    "x-burger",
    record(
      {
        id: "x-burger",
        name: "X-Burger",
        description: "Hambúrguer com queijo.",
        category: "lanches",
        priceCents: 2290,
      },
      products,
    ),
  );
  Product.findAll = async ({ where } = {}) =>
    [...products.values()].filter((product) => {
      if (Array.isArray(where?.id)) return where.id.includes(product.id);
      return !where?.category || where.category === product.category;
    });
  Product.findByPk = async (id) => products.get(id) ?? null;
  Product.create = async (values) => {
    const product = record(values, products);
    products.set(product.id, product);
    return product;
  };
  Order.findAll = async () => orders;
  Order.create = async (values) => {
    const order = record({ id: randomUUID(), ...values }, orders);
    orders.push(order);
    return order;
  };

  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  if (server)
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  Product.findAll = originals.productFindAll;
  Product.findByPk = originals.productFindByPk;
  Product.create = originals.productCreate;
  Order.findAll = originals.orderFindAll;
  Order.create = originals.orderCreate;
});

test("expõe CRUD de produtos e persiste pedidos com preços calculados pelo servidor", async () => {
  const listResponse = await fetch(`${baseUrl}/products?category=lanches`);
  assert.equal(listResponse.status, 200);
  assert.deepEqual(
    (await listResponse.json()).products.map((product) => product.id),
    ["x-burger"],
  );

  const corsResponse = await fetch(`${baseUrl}/products`, {
    headers: { Origin: "http://localhost:8080" },
  });
  assert.equal(corsResponse.headers.get("access-control-allow-origin"), "http://localhost:8080");

  const createResponse = await fetch(`${baseUrl}/products`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: "suco-teste",
      name: "Suco de teste",
      description: "Suco natural.",
      priceCents: 800,
      category: "bebidas",
    }),
  });
  assert.equal(createResponse.status, 201);

  const updateResponse = await fetch(`${baseUrl}/products/suco-teste`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Suco atualizado",
      description: "Suco natural atualizado.",
      priceCents: 900,
      category: "bebidas",
    }),
  });
  assert.equal(updateResponse.status, 200);
  assert.equal((await updateResponse.json()).product.priceCents, 900);

  const invalidOrder = await fetch(`${baseUrl}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items: [] }),
  });
  assert.equal(invalidOrder.status, 400);

  const createOrderResponse = await fetch(`${baseUrl}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      items: [
        { productId: "x-burger", quantity: 2 },
        { productId: "x-burger", quantity: 1 },
      ],
    }),
  });
  assert.equal(createOrderResponse.status, 201);
  const { order } = await createOrderResponse.json();
  assert.equal(order.totalCents, 6870);
  assert.equal(order.items[0].quantity, 3);

  const listOrdersResponse = await fetch(`${baseUrl}/orders`);
  assert.equal((await listOrdersResponse.json()).orders.length, 1);

  const deleteResponse = await fetch(`${baseUrl}/products/suco-teste`, { method: "DELETE" });
  assert.equal(deleteResponse.status, 204);
  const missingProduct = await fetch(`${baseUrl}/products/suco-teste`);
  assert.equal(missingProduct.status, 404);
});
