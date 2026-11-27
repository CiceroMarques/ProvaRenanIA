import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatBRL, type Product } from "@/lib/cart";

export function ProductCard({ product, onAdd }: { product: Product; onAdd: () => void }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border bg-card shadow-sm">
      {product.image && (
        <img
          src={product.image}
          alt={`Foto ilustrativa de ${product.name}`}
          width={600}
          height={600}
          loading="lazy"
          className="aspect-square w-full bg-secondary object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-lg font-semibold text-foreground">{product.name}</h3>
        <p className="flex-1 text-sm text-muted-foreground">{product.description}</p>
        <p className="text-xl font-bold text-primary">{formatBRL(product.priceCents)}</p>
        <Button
          onClick={onAdd}
          className="h-11 w-full"
          aria-label={`Adicionar ${product.name} ao carrinho`}
        >
          <Plus aria-hidden /> Adicionar ao carrinho
        </Button>
      </div>
    </article>
  );
}
