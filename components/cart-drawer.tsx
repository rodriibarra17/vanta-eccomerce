"use client";

import { Minus, Plus, Send, Trash2, X } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { formatARS } from "@/lib/format";
import { restoreFromStorage, storageKeys } from "@/lib/admin-store";
import type { SiteContent, WhatsAppOrder } from "@/lib/types";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5491130676740";

export function CartDrawer({ content }: { content: SiteContent["whatsapp"] }) {
  const { items, isOpen, closeCart, removeItem, updateQuantity, total, clearCart } = useCart();

  const checkout = () => {
    if (!items.length) return;

    const lines = items.map(
      (item) =>
        `- ${item.brand} ${item.name} | talle ${item.size} | cantidad ${item.quantity} | ${formatARS(
          item.price * item.quantity
        )}`
    );

    const message = [
      content.cartIntro,
      "",
      ...lines,
      "",
      `Total: ${formatARS(total)}`
    ].join("\n");

    const orders = restoreFromStorage<WhatsAppOrder[]>(storageKeys.orders, []);
    const nextOrder: WhatsAppOrder = {
      id: `WA-${Date.now()}`,
      createdAt: new Date().toISOString(),
      customer: "Cliente WhatsApp",
      items,
      total,
      channel: "WhatsApp",
      status: "Enviado"
    };
    window.localStorage.setItem(storageKeys.orders, JSON.stringify([nextOrder, ...orders].slice(0, 100)));

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank");
    clearCart();
  };

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/70 transition ${isOpen ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={closeCart}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col bg-white text-black shadow-2xl transition duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-5">
          <div>
            <p className="text-xs font-black uppercase text-black/50">Compra por WhatsApp</p>
            <h2 className="display-text text-2xl">Tu carrito</h2>
          </div>
          <button aria-label="Cerrar carrito" className="grid h-11 w-11 place-items-center bg-black text-white" onClick={closeCart}>
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {!items.length && (
            <div className="grid min-h-80 place-items-center border border-dashed border-black/15 p-8 text-center">
              <div>
                <p className="display-text text-2xl">{content.emptyTitle}</p>
                <p className="mt-2 text-sm text-black/55">{content.emptyText}</p>
              </div>
            </div>
          )}

          <div className="grid gap-4">
            {items.map((item) => {
              const key = `${item.productId}:${item.size}`;
              return (
                <article key={key} className="grid grid-cols-[92px_1fr] gap-4 border border-black/10 p-3">
                  <img src={item.image} alt={item.name} className="h-24 w-full object-cover" />
                  <div className="min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-black uppercase text-black/45">{item.brand}</p>
                        <h3 className="line-clamp-2 font-black uppercase leading-tight">{item.name}</h3>
                      </div>
                      <button aria-label="Eliminar producto" onClick={() => removeItem(key)} className="text-black/45 hover:text-black">
                        <Trash2 size={17} />
                      </button>
                    </div>
                    <p className="mt-1 text-sm text-black/60">Talle {item.size}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-black/10">
                        <button aria-label="Restar cantidad" className="grid h-9 w-9 place-items-center" onClick={() => updateQuantity(key, item.quantity - 1)}>
                          <Minus size={14} />
                        </button>
                        <span className="grid h-9 min-w-9 place-items-center text-sm font-black">{item.quantity}</span>
                        <button aria-label="Sumar cantidad" className="grid h-9 w-9 place-items-center" onClick={() => updateQuantity(key, item.quantity + 1)}>
                          <Plus size={14} />
                        </button>
                      </div>
                      <strong>{formatARS(item.price * item.quantity)}</strong>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="border-t border-black/10 p-5">
          <div className="mb-4 grid gap-2 text-sm">
            <div className="flex justify-between">
              <span className="text-black/55">Mercado Pago</span>
              <strong>Disponible</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-black/55">Transferencia bancaria</span>
              <strong>Disponible</strong>
            </div>
            <div className="flex justify-between">
              <span className="text-black/55">Efectivo</span>
              <strong>Disponible</strong>
            </div>
          </div>
          <div className="mb-4 flex items-end justify-between">
            <span className="text-sm font-black uppercase text-black/50">{content.totalLabel}</span>
            <strong className="display-text text-3xl">{formatARS(total)}</strong>
          </div>
          <button
            onClick={checkout}
            disabled={!items.length}
            className="flex w-full items-center justify-center gap-2 bg-black px-5 py-4 font-black uppercase text-white transition hover:bg-vanta-blue hover:text-black disabled:cursor-not-allowed disabled:bg-black/20"
          >
            <Send size={18} />
            {content.checkoutButton}
          </button>
        </div>
      </aside>
    </>
  );
}
