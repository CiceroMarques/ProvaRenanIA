import type { CartItem, Product } from "./cart";
import { PRODUCT_IMAGES } from "./products";

const apiUrl = (import.meta.env.VITE_API_URL || "http://localhost:3001").replace(/\/$/, "");

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${apiUrl}/api${path}`, {
    ...options,
    headers: {
      ...(options?.body ? { "Content-Type": "application/json" } : {}),
      ...options?.headers,
    },
  });
  const payload = (await response.json()) as T & { message?: string };

  if (!response.ok) {
    throw new Error(payload.message ?? `A solicitação falhou (HTTP ${response.status}).`);
  }

  return payload;
}

interface ApiProduct {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  category: Product["category"];
}

export async function fetchProducts(signal?: AbortSignal): Promise<Product[]> {
  const { products } = await request<{ products: ApiProduct[] }>("/products", { signal });
  return products.map((product) => ({
    ...product,
    image: PRODUCT_IMAGES[product.id],
  }));
}

export async function submitOrder(cart: CartItem[]) {
  const { order } = await request<{
    order: {
      id: string;
      totalCents: number;
      items: Array<{
        productId: string;
        name: string;
        category: Product["category"];
        priceCents: number;
        quantity: number;
      }>;
    };
  }>("/orders", {
    method: "POST",
    body: JSON.stringify({
      items: cart.map(({ product, quantity }) => ({
        productId: product.id,
        quantity,
      })),
    }),
  });

  return {
    number: order.id,
    items: order.items.map((item) => ({
      product: {
        id: item.productId,
        name: item.name,
        description: "",
        category: item.category,
        priceCents: item.priceCents,
        image: PRODUCT_IMAGES[item.productId],
      },
      quantity: item.quantity,
    })),
  };
}
