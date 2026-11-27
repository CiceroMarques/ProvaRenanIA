import { describe, expect, it } from "vitest";
import {
  addToCart,
  cartCount,
  cartTotal,
  changeQuantity,
  formatBRL,
  itemSubtotal,
} from "@/lib/cart";

const burger = {
  id: "x-burger",
  name: "X-Burger",
  description: "Pão, hambúrguer e queijo.",
  priceCents: 2290,
  category: "lanches" as const,
};
const refri = {
  id: "refrigerante",
  name: "Refrigerante Lata",
  description: "Lata de 350 ml.",
  priceCents: 600,
  category: "bebidas" as const,
};

describe("carrinho", () => {
  it("adicionar o mesmo produto aumenta a quantidade", () => {
    const c = addToCart(addToCart([], burger), burger);
    expect(c).toHaveLength(1);
    expect(c[0]!.quantity).toBe(2);
  });
  it("subtotal = preço × quantidade e total = soma", () => {
    let c = addToCart(addToCart([], burger), burger);
    c = addToCart(c, refri);
    expect(itemSubtotal(c[0]!)).toBe(4580);
    expect(cartTotal(c)).toBe(5180);
    expect(cartCount(c)).toBe(3);
  });
  it("remove ao chegar a zero e nunca fica negativo", () => {
    const c = changeQuantity(addToCart([], burger), burger.id, -1);
    expect(c).toHaveLength(0);
    expect(changeQuantity(c, burger.id, -1)).toHaveLength(0);
  });
  it("formata em reais", () => {
    expect(formatBRL(0)).toBe("R$ 0,00");
    expect(formatBRL(2290)).toBe("R$ 22,90");
  });
});
