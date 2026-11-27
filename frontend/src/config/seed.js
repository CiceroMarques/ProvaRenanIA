import Product from "../model/product.js";

const initialProducts = [
  {
    id: "x-burger",
    name: "X-Burger",
    priceCents: 2290,
    category: "lanches",
    description: "Pão macio, hambúrguer artesanal, queijo e molho especial.",
  },
  {
    id: "x-salada",
    name: "X-Salada",
    priceCents: 2590,
    category: "lanches",
    description: "Hambúrguer artesanal, queijo, alface, tomate e molho especial.",
  },
  {
    id: "x-bacon",
    name: "X-Bacon",
    priceCents: 2890,
    category: "lanches",
    description: "Hambúrguer artesanal, queijo, bacon crocante e molho especial.",
  },
  {
    id: "refrigerante",
    name: "Refrigerante Lata",
    priceCents: 600,
    category: "bebidas",
    description: "Refrigerante em lata de 350 ml.",
  },
  {
    id: "suco",
    name: "Suco Natural",
    priceCents: 890,
    category: "bebidas",
    description: "Suco natural de laranja, preparado na hora.",
  },
  {
    id: "agua",
    name: "Água Mineral",
    priceCents: 400,
    category: "bebidas",
    description: "Água mineral sem gás de 500 ml.",
  },
];

export async function seedProducts() {
  await Product.bulkCreate(initialProducts, { ignoreDuplicates: true });
}
