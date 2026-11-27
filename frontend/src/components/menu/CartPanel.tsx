import { AlertCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cartCount, cartTotal, formatBRL, itemSubtotal, type CartItem } from "@/lib/cart";

interface Props {
  cart: CartItem[];
  onChange: (id: string, delta: number) => void;
  onCheckout: () => void;
  processing: boolean;
  error: string | null;
}

export function CartPanel({ cart, onChange, onCheckout, processing, error }: Props) {
  return (
    <section aria-labelledby="cart-title" className="flex flex-col gap-4">
      <h2 id="cart-title" className="flex items-center gap-2 text-xl font-semibold">
        <ShoppingBag className="size-5 text-primary" aria-hidden /> Seu carrinho
      </h2>
      {cart.length === 0 ? (
        <p className="rounded-lg bg-secondary p-4 text-sm text-secondary-foreground">
          Seu carrinho está vazio. Adicione produtos do cardápio.
        </p>
      ) : (
        <ul className="flex flex-col divide-y">
          {cart.map((item) => (
            <li key={item.product.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-2 py-3">
              <div className="min-w-0">
                <p className="truncate font-medium">{item.product.name}</p>
                <p className="text-sm text-muted-foreground">{formatBRL(item.product.priceCents)} cada</p>
              </div>
              <p className="text-right font-semibold" aria-label={`Subtotal ${formatBRL(itemSubtotal(item))}`}>
                {formatBRL(itemSubtotal(item))}
              </p>
              <div className="col-span-2 flex items-center gap-2">
                <Button variant="outline" size="icon" className="size-10" onClick={() => onChange(item.product.id, -1)} aria-label={`Diminuir quantidade de ${item.product.name}`}>
                  <Minus aria-hidden />
                </Button>
                <span className="w-8 text-center font-medium" aria-live="polite" aria-label={`Quantidade: ${item.quantity}`}>{item.quantity}</span>
                <Button variant="outline" size="icon" className="size-10" onClick={() => onChange(item.product.id, 1)} aria-label={`Aumentar quantidade de ${item.product.name}`}>
                  <Plus aria-hidden />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <dl className="flex flex-col gap-1 border-t pt-4">
        <div className="flex justify-between text-sm text-muted-foreground">
          <dt>Total de itens</dt><dd>{cartCount(cart)}</dd>
        </div>
        <div className="flex justify-between text-lg font-bold">
          <dt>Total</dt><dd>{formatBRL(cartTotal(cart))}</dd>
        </div>
      </dl>
      {error && (
        <p role="alert" className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
      <Button className="h-12 text-base" onClick={onCheckout} disabled={processing}>
        {processing ? "Processando..." : "Finalizar pedido"}
      </Button>
    </section>
  );
}
