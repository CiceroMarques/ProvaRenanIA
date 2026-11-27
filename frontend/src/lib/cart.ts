// Pure cart logic. Prices are integer cents so totals never drift.
export type Category = "lanches" | "bebidas";
export interface Product {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: Category;
  image?: string;
}
export interface CartItem {
  product: Product;
  quantity: number;
}

export function addToCart(cart: CartItem[], product: Product): CartItem[] {
  const found = cart.find((i) => i.product.id === product.id);
  if (found) return changeQuantity(cart, product.id, 1);
  return [...cart, { product, quantity: 1 }];
}

export function changeQuantity(cart: CartItem[], productId: string, delta: number): CartItem[] {
  return cart
    .map((i) =>
      i.product.id === productId ? { ...i, quantity: Math.max(0, i.quantity + delta) } : i,
    )
    .filter((i) => i.quantity > 0);
}

export const itemSubtotal = (i: CartItem) => i.product.priceCents * i.quantity;
export const cartTotal = (cart: CartItem[]) => cart.reduce((s, i) => s + itemSubtotal(i), 0);
export const cartCount = (cart: CartItem[]) => cart.reduce((s, i) => s + i.quantity, 0);

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
export const formatBRL = (cents: number) => brl.format(cents / 100).replace(/\u00a0/g, " ");
