import { afterEach, describe, expect, it, vi } from "vitest";
import type { CartItem } from "@/lib/cart";
import { submitOrder } from "@/lib/menu-api";
import { PRODUCT_IMAGES } from "@/lib/products";

describe("finalização do pedido", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("envia os produtos do carrinho e usa os dados confirmados pela API", async () => {
    const fetchMock = vi.fn<typeof fetch>();
    fetchMock.mockResolvedValue(
      new Response(
        JSON.stringify({
          order: {
            id: "pedido-123",
            totalCents: 5180,
            items: [
              {
                productId: "x-burger",
                name: "X-Burger",
                category: "lanches",
                priceCents: 2290,
                quantity: 2,
              },
              {
                productId: "refrigerante",
                name: "Refrigerante Lata",
                category: "bebidas",
                priceCents: 600,
                quantity: 1,
              },
            ],
          },
        }),
        { status: 201, headers: { "Content-Type": "application/json" } },
      ),
    );
    vi.stubGlobal("fetch", fetchMock);

    const cart: CartItem[] = [
      {
        product: {
          id: "x-burger",
          name: "X-Burger",
          description: "Pão, hambúrguer e queijo.",
          priceCents: 2290,
          category: "lanches",
        },
        quantity: 2,
      },
      {
        product: {
          id: "refrigerante",
          name: "Refrigerante Lata",
          description: "Lata de 350 ml.",
          priceCents: 600,
          category: "bebidas",
        },
        quantity: 1,
      },
    ];

    const order = await submitOrder(cart);

    expect(fetchMock).toHaveBeenCalledOnce();
    const [url, options] = fetchMock.mock.calls[0]!;
    expect(url).toBe("http://localhost:3001/api/orders");
    expect(options?.method).toBe("POST");
    expect(options?.body).toBe(
      JSON.stringify({
        items: [
          { productId: "x-burger", quantity: 2 },
          { productId: "refrigerante", quantity: 1 },
        ],
      }),
    );
    expect(order).toEqual({
      number: "pedido-123",
      items: [
        {
          product: {
            id: "x-burger",
            name: "X-Burger",
            description: "",
            category: "lanches",
            priceCents: 2290,
            image: PRODUCT_IMAGES["x-burger"],
          },
          quantity: 2,
        },
        {
          product: {
            id: "refrigerante",
            name: "Refrigerante Lata",
            description: "",
            category: "bebidas",
            priceCents: 600,
            image: PRODUCT_IMAGES.refrigerante,
          },
          quantity: 1,
        },
      ],
    });
  });
});
