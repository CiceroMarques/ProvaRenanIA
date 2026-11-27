import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cartTotal, formatBRL, itemSubtotal, type CartItem } from "@/lib/cart";

export interface Order {
  number: string;
  items: CartItem[];
}

export function OrderConfirmation({
  order,
  onClose,
}: {
  order: Order | null;
  onClose: () => void;
}) {
  return (
    <Dialog open={!!order} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        {order && (
          <>
            <DialogHeader>
              <CheckCircle2 className="size-10 text-primary" aria-hidden />
              <DialogTitle>Pedido confirmado com sucesso!</DialogTitle>
              <DialogDescription>
                Pedido nº <strong className="text-foreground">{order.number}</strong>. Pedido
                registrado; nenhum pagamento foi realizado.
              </DialogDescription>
            </DialogHeader>
            <table className="w-full text-sm">
              <caption className="sr-only">Resumo do pedido</caption>
              <thead className="text-left text-muted-foreground">
                <tr>
                  <th className="py-1 font-medium">Produto</th>
                  <th className="text-center font-medium">Qtd.</th>
                  <th className="text-right font-medium">Unit.</th>
                  <th className="text-right font-medium">Subtotal</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {order.items.map((i) => (
                  <tr key={i.product.id}>
                    <td className="py-2">{i.product.name}</td>
                    <td className="text-center">{i.quantity}</td>
                    <td className="text-right">{formatBRL(i.product.priceCents)}</td>
                    <td className="text-right">{formatBRL(itemSubtotal(i))}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t font-bold">
                  <td colSpan={3} className="pt-3">
                    Total
                  </td>
                  <td className="pt-3 text-right">{formatBRL(cartTotal(order.items))}</td>
                </tr>
              </tfoot>
            </table>
            <DialogFooter>
              <Button className="h-11 w-full" onClick={onClose}>
                Voltar ao cardápio
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
