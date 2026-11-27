import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ShoppingBag, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { ProductCard } from "@/components/menu/ProductCard";
import { CartPanel } from "@/components/menu/CartPanel";
import { OrderConfirmation, type Order } from "@/components/menu/OrderConfirmation";
import {
  addToCart,
  cartCount,
  cartTotal,
  changeQuantity,
  formatBRL,
  type CartItem,
  type Product,
} from "@/lib/cart";
import { fetchProducts, submitOrder } from "@/lib/menu-api";
import { CATEGORIES, type CategoryFilter } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sabor & Ponto — Cardápio Digital" },
      {
        name: "description",
        content: "Cardápio digital interativo da lanchonete Sabor & Ponto (dados demonstrativos).",
      },
    ],
  }),
  component: Index,
});

const EMPTY_MSG = "Adicione pelo menos um produto antes de finalizar o pedido.";

function Index() {
  const [category, setCategory] = useState<CategoryFilter>("todas");
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [catalogRetry, setCatalogRetry] = useState(0);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoadingProducts(true);
    setCatalogError(null);
    fetchProducts(controller.signal)
      .then(setProducts)
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setCatalogError(
            cause instanceof Error ? cause.message : "Não foi possível carregar o cardápio.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoadingProducts(false);
      });

    return () => controller.abort();
  }, [catalogRetry]);

  const visible = category === "todas" ? products : products.filter((p) => p.category === category);
  const count = cartCount(cart);

  const add = (id: string) => {
    const p = products.find((x) => x.id === id);
    if (!p) {
      setError("Este produto não está disponível no cardápio.");
      return;
    }
    setCart((c) => addToCart(c, p));
    setError(null);
  };
  const change = (id: string, d: number) => setCart((c) => changeQuantity(c, id, d));

  const checkout = async () => {
    if (busy.current) return;
    if (cart.length === 0) return setError(EMPTY_MSG);
    busy.current = true;
    setProcessing(true);
    setError(null);

    try {
      const confirmedOrder = await submitOrder(cart);
      setOrder(confirmedOrder);
      setCart([]);
      setSheetOpen(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Não foi possível registrar o pedido.");
    } finally {
      setProcessing(false);
      busy.current = false;
    }
  };

  const panel = (
    <CartPanel
      cart={cart}
      onChange={change}
      onCheckout={checkout}
      processing={processing}
      error={error}
    />
  );

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
              <UtensilsCrossed className="size-5" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="truncate text-lg font-bold leading-tight">Sabor &amp; Ponto</p>
              <p className="text-sm text-muted-foreground">Cardápio Digital</p>
            </div>
          </div>
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                className="relative h-11 gap-2 lg:pointer-events-none"
                aria-label={`Carrinho com ${count} ${count === 1 ? "item" : "itens"}`}
              >
                <ShoppingBag aria-hidden />
                <span className="font-semibold">{count}</span>
                <span className="hidden sm:inline">{count === 1 ? "item" : "itens"}</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full overflow-y-auto p-6 sm:max-w-md lg:hidden">
              <SheetTitle className="sr-only">Carrinho</SheetTitle>
              {panel}
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-4 py-8 pb-28 lg:grid-cols-[minmax(0,1fr)_340px] lg:pb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Nosso Cardápio</h1>
          <p className="mt-1 text-muted-foreground">Escolha seus produtos favoritos.</p>
          <p className="mt-2 inline-block rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground">
            Dados demonstrativos — produtos e preços fictícios.
          </p>

          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="mt-6 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((c) => (
              <Button
                key={c.id}
                variant={category === c.id ? "default" : "outline"}
                aria-pressed={category === c.id}
                className="h-11 rounded-full px-5"
                onClick={() => setCategory(c.id)}
              >
                {c.label}
              </Button>
            ))}
          </div>

          <h2 className="sr-only">Produtos</h2>
          {loadingProducts ? (
            <p className="mt-6" role="status">
              Carregando cardápio...
            </p>
          ) : catalogError ? (
            <div
              className="mt-6 rounded-lg border border-destructive/40 bg-destructive/10 p-4"
              role="alert"
            >
              <p>Não foi possível carregar o cardápio: {catalogError}</p>
              <Button
                className="mt-3"
                variant="outline"
                onClick={() => setCatalogRetry((retry) => retry + 1)}
              >
                Tentar novamente
              </Button>
            </div>
          ) : visible.length === 0 ? (
            <p className="mt-6 text-muted-foreground">Nenhum produto encontrado nesta categoria.</p>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 xl:grid-cols-3">
              {visible.map((p) => (
                <ProductCard key={p.id} product={p} onAdd={() => add(p.id)} />
              ))}
            </div>
          )}
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-xl border bg-card p-5 shadow-sm">{panel}</div>
        </aside>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t bg-card p-3 lg:hidden">
        <Button
          className="h-12 w-full justify-between text-base"
          onClick={() => setSheetOpen(true)}
        >
          <span className="flex items-center gap-2">
            <ShoppingBag aria-hidden /> Ver carrinho ({count})
          </span>
          <span>{formatBRL(cartTotal(cart))}</span>
        </Button>
      </div>

      <OrderConfirmation order={order} onClose={() => setOrder(null)} />
    </div>
  );
}
