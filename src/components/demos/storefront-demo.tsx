"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useTabs } from "@/components/shared/use-tabs";
import { Button } from "@/components/ui/button";

/**
 * Vitrine funcional em miniatura.
 *
 * Escolher produto, ler o detalhe, somar ao carrinho e ver o subtotal —
 * tudo funciona de verdade, porque o briefing proíbe controle decorativo
 * fingindo funcionar. O que é ilustrativo é o catálogo: produto e preço
 * aqui não são de loja nenhuma, e a legenda da moldura diz isso.
 */

const products = [
  {
    id: "basket",
    name: "Woven market basket",
    price: 180,
    detail: "Hand-woven, two sizes, made to order. The kind of product where stock is finite and the page has to say so.",
    note: "Made to order · 2 sizes",
  },
  {
    id: "cushion",
    name: "Linen cushion cover",
    price: 120,
    detail: "Four colourways, one price. Variants that do not change cost are a selector, not separate products.",
    note: "4 colourways",
  },
  {
    id: "mug",
    name: "Ceramic mug, set of two",
    price: 150,
    detail: "Sold as a pair. Bundles need their own stock rule, or the inventory drifts the first week.",
    note: "Sold as a pair",
  },
];

const money = (value: number) => `$${value.toFixed(2)}`;

export function StorefrontDemo() {
  const { active, tabProps, panelProps, onKeyDown } = useTabs(products.length);
  const [cart, setCart] = React.useState<Record<string, number>>({});

  const product = products[active];
  const lines = products
    .map((item) => ({ item, qty: cart[item.id] ?? 0 }))
    .filter((line) => line.qty > 0);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = lines.reduce((sum, line) => sum + line.qty * line.item.price, 0);

  const add = (id: string) => setCart((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  const remove = (id: string) =>
    setCart((prev) => {
      const qty = (prev[id] ?? 0) - 1;
      const next = { ...prev };
      if (qty > 0) next[id] = qty;
      else delete next[id];
      return next;
    });

  return (
    <div className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] sm:gap-6">
        <div
          role="tablist"
          aria-label="Illustrative products"
          onKeyDown={onKeyDown}
          className="flex flex-col gap-2"
        >
          {products.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.id}
                type="button"
                {...tabProps(index, "storefront")}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-md border px-3 py-2.5 text-left transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                  selected
                    ? "border-accent/50 bg-accent/[0.07]"
                    : "border-border/70 hover:border-border hover:bg-secondary/60",
                )}
              >
                <span className="flex flex-col gap-0.5">
                  <span
                    className={cn(
                      "text-sm transition-colors",
                      selected ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {item.name}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground/80">
                    {item.note}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-xs",
                    selected ? "text-accent-ink" : "text-muted-foreground",
                  )}
                >
                  {money(item.price)}
                </span>
              </button>
            );
          })}
        </div>

        <div {...panelProps(active, "storefront")} className="flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-3">
            <h4 className="text-sm font-medium text-foreground">{product.name}</h4>
            <span className="font-mono text-sm text-accent-ink">{money(product.price)}</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{product.detail}</p>
          <Button size="sm" className="w-fit" onClick={() => add(product.id)}>
            Add to cart
          </Button>
        </div>
      </div>

      {/* Carrinho — some quando está vazio, em vez de mostrar caixa vazia. */}
      <div className="border-t border-border/60 pt-4" aria-live="polite">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
            Cart · {count} {count === 1 ? "item" : "items"}
          </span>
          {count > 0 ? (
            <button
              type="button"
              onClick={() => setCart({})}
              className="rounded font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear
            </button>
          ) : null}
        </div>

        {count === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">
            Nothing added yet — pick a product and add it.
          </p>
        ) : (
          <>
            <ul className="mt-3 flex flex-col gap-2">
              {lines.map(({ item, qty }) => (
                <li key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="truncate text-muted-foreground">{item.name}</span>
                  <span className="flex items-center gap-3">
                    <span className="font-mono text-xs text-foreground">
                      {money(qty * item.price)}
                    </span>
                    {/* Controle de quantidade de verdade: tira e poe. So
                        "remover" obrigava a voltar ao produto para somar
                        mais um. */}
                    <span className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label={`Remove one ${item.name}`}
                        className="h-6 w-6 rounded border border-border font-mono text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        −
                      </button>
                      <span
                        className="w-5 text-center font-mono text-xs text-foreground"
                        aria-label={`${qty} in cart`}
                      >
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => add(item.id)}
                        aria-label={`Add one more ${item.name}`}
                        className="h-6 w-6 rounded border border-border font-mono text-xs text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        +
                      </button>
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3">
              <span className="text-sm text-foreground">Subtotal</span>
              <span className="font-mono text-sm text-accent-ink">{money(subtotal)}</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
