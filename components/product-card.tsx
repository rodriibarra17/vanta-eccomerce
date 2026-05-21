"use client";

import { CreditCard, ShieldCheck, ShoppingBag, Star, Truck, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/components/cart-provider";
import { formatARS } from "@/lib/format";
import type { Product, SiteContent } from "@/lib/types";

export function ProductCard({
  product,
  labels,
  content,
  relatedProducts = [],
  priority = false,
  light = false
}: {
  product: Product;
  labels: SiteContent["productLabels"];
  content?: SiteContent;
  relatedProducts?: Product[];
  priority?: boolean;
  light?: boolean;
}) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.sizes[0]);
  const [imageIndex, setImageIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const closeDetail = useCallback(() => setIsOpen(false), []);
  const images = product.images.slice(0, 5);
  const isLowStock = product.stock > 0 && product.stock <= 6;
  const isBestSeller = product.added >= 200;

  return (
    <article data-product-card className={`group flex h-full flex-col border transition duration-500 hover:-translate-y-1 hover:border-vanta-blue/60 hover:shadow-[0_26px_70px_rgba(85,199,255,0.14)] ${light ? "border-black/10 bg-black/[0.025] text-black hover:bg-black/[0.035]" : "border-white/10 bg-white/[0.03] text-white hover:bg-white/[0.045]"}`}>
      <div className="relative aspect-[5/4] overflow-hidden bg-zinc-950">
        <button
          className="h-full w-full text-left"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setIsOpen(true);
          }}
          aria-label={`Ver ${product.name}`}
        >
          <img
            src={images[imageIndex]}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.035]"
          />
        </button>
        <div className="absolute inset-x-0 top-0 flex items-start justify-end p-3">
          <div className="hidden">
            {isLowStock && (
              <span className="border border-vanta-blue/50 bg-black/82 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-vanta-blue backdrop-blur">
                Últimas unidades
              </span>
            )}
            {isBestSeller && (
              <span className="inline-flex items-center gap-1 border border-white/18 bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-black backdrop-blur">
                <Star size={12} /> {labels.bestSeller}
              </span>
            )}
          </div>
          {product.discount > 0 && (
            <span className="bg-black/88 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-vanta-blue backdrop-blur">
              -{product.discount}%
            </span>
          )}
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex gap-1 overflow-x-auto pb-1 hide-scrollbar">
          {images.map((image, index) => (
            <button
              key={image}
              aria-label={`Ver imagen ${index + 1}`}
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setImageIndex(index);
              }}
              className={`h-11 min-w-14 overflow-hidden border transition sm:h-2.5 sm:min-w-8 ${
                index === imageIndex ? "bg-vanta-blue" : "bg-black/40"
              }`}
            >
              <img src={image} alt="" className="h-full w-full object-cover sm:hidden" />
            </button>
          ))}
        </div>
        <span className="absolute bottom-3 right-3 hidden items-center gap-1 bg-black/75 px-2 py-1 text-[11px] font-black uppercase text-white backdrop-blur sm:inline-flex">
          Ver producto
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        {(product.badges.length > 0 || isLowStock || isBestSeller) && (
          <div className="flex flex-wrap gap-1.5">
            {product.badges.slice(0, 2).map((badge) => (
              <span key={badge} className={`border px-2 py-1 text-[9px] font-black uppercase tracking-[0.08em] ${light ? "border-black/10 bg-white text-black" : "border-white/10 bg-white text-black"}`}>
                {badge}
              </span>
            ))}
            {isLowStock && (
              <span className="border border-vanta-blue/35 bg-vanta-blue/10 px-2 py-1 text-[9px] font-black uppercase tracking-[0.08em] text-vanta-blue">
                {labels.lowStock}
              </span>
            )}
            {isBestSeller && (
              <span className={`inline-flex items-center gap-1 border px-2 py-1 text-[9px] font-black uppercase tracking-[0.08em] ${light ? "border-black/10 text-black" : "border-white/12 text-white"}`}>
                <Star size={11} /> {labels.bestSeller}
              </span>
            )}
          </div>
        )}
        <div className="grid gap-2">
          <p className="text-[0.68rem] font-black uppercase tracking-[0.14em] text-vanta-blue">{product.brand}</p>
          <h3 className="text-lg font-black uppercase leading-tight">{product.name}</h3>
          <p className={`text-sm leading-6 ${light ? "text-black/56" : "text-white/54"}`}>{product.description}</p>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {product.sizes.map((option) => (
            <button
              key={option}
              onClick={() => setSize(option)}
              className={`h-11 min-w-11 border px-2 text-sm font-black transition duration-300 sm:h-9 sm:min-w-10 ${
                size === option
                  ? "border-vanta-blue bg-vanta-blue text-black"
                  : light
                    ? "border-black/10 bg-black/[0.035] text-black hover:-translate-y-0.5 hover:border-vanta-blue/70"
                    : "border-white/10 bg-white/[0.035] text-white hover:-translate-y-0.5 hover:border-vanta-blue/70"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className={`mt-auto border-t pt-4 ${light ? "border-black/10" : "border-white/10"}`}>
          <div className="flex items-end justify-between gap-4">
            <div>
              {product.compareAtPrice && (
                <p className={`text-xs font-bold line-through ${light ? "text-black/35" : "text-white/35"}`}>
                  {formatARS(product.compareAtPrice)}
                </p>
              )}
              <p className="text-xl font-black leading-none">{formatARS(product.price)}</p>
            </div>
            <div className={`text-right text-[0.68rem] font-black uppercase leading-5 ${light ? "text-black/42" : "text-white/42"}`}>
              <p>{labels.stock} {product.stock}</p>
            </div>
          </div>
        </div>

        <button
          onClick={() => addItem(product, size)}
          className={`flex min-h-12 items-center justify-center gap-2 border px-4 py-3 text-sm font-black uppercase tracking-[0.1em] transition duration-300 hover:-translate-y-0.5 hover:border-vanta-blue hover:bg-vanta-blue hover:text-black active:translate-y-0 ${light ? "border-black bg-black text-white" : "border-white bg-white text-black"}`}
        >
          <ShoppingBag size={18} />
          {labels.addToCart}
        </button>
      </div>
      {isOpen && content && createPortal(
        <ProductDetailModal
          product={product}
          images={images}
          imageIndex={imageIndex}
          setImageIndex={setImageIndex}
          size={size}
          setSize={setSize}
          onClose={closeDetail}
          onAdd={() => addItem(product, size)}
          content={content}
          relatedProducts={relatedProducts}
        />,
        document.body
      )}
    </article>
  );
}

function ProductDetailModal({
  product,
  images,
  imageIndex,
  setImageIndex,
  size,
  setSize,
  onClose,
  onAdd,
  content,
  relatedProducts
}: {
  product: Product;
  images: string[];
  imageIndex: number;
  setImageIndex: (index: number) => void;
  size: string;
  setSize: (size: string) => void;
  onClose: () => void;
  onAdd: () => void;
  content: SiteContent;
  relatedProducts: Product[];
}) {
  const { addItem } = useCart();
  const infoItems = [
    [Truck, content.benefits[0]?.title || "Envios", content.benefits[0]?.text || ""],
    [CreditCard, content.benefits[1]?.title || "Pagos", content.benefits[1]?.text || ""],
    [ShieldCheck, content.benefits[2]?.title || "Garantia", content.benefits[2]?.text || ""]
  ] as const;

  useEffect(() => {
    const originalBodyOverflow = document.body.style.overflow;
    const originalHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalBodyOverflow;
      document.documentElement.style.overflow = originalHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] overflow-y-auto overscroll-contain bg-black/88 p-0 text-black backdrop-blur-md sm:p-6"
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
    >
      <div
        className="mx-auto grid min-h-dvh w-full max-w-6xl bg-white shadow-2xl sm:min-h-0 lg:grid-cols-[1.04fr_0.96fr]"
        onClick={(event) => event.stopPropagation()}
        onPointerDown={(event) => event.stopPropagation()}
      >
        <div className="bg-black p-3 sm:p-5">
          <div className="aspect-[4/3] overflow-hidden bg-zinc-950">
            <img src={images[imageIndex]} alt={product.name} className="h-full w-full object-contain transition duration-500 hover:scale-[1.02]" />
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
            {images.map((image, index) => (
              <button
                key={image}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  setImageIndex(index);
                }}
                className={`h-20 min-w-24 overflow-hidden border transition ${index === imageIndex ? "border-vanta-blue" : "border-white/15 opacity-70"}`}
              >
                <img src={image} alt="" className="h-full w-full object-cover object-center" />
              </button>
            ))}
          </div>
        </div>

        <div className="relative p-5 pb-8 sm:p-7">
          <button
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onClose();
            }}
            onPointerDown={(event) => event.stopPropagation()}
            className="fixed right-4 top-4 z-30 grid h-12 w-12 place-items-center bg-black text-white transition duration-300 hover:bg-vanta-blue hover:text-black sm:absolute sm:h-11 sm:w-11"
            aria-label="Cerrar producto"
          >
            <X size={20} />
          </button>
          <p className="text-xs font-black uppercase text-vanta-blue">{product.brand}</p>
          <h2 className="display-text mt-3 pr-12 text-3xl leading-none sm:text-5xl">{product.name}</h2>
          <p className="mt-4 text-sm leading-6 text-black/62">{product.description}</p>

          <div className="mt-6 flex items-end justify-between gap-4 border-y border-black/10 py-5">
            <div>
              {product.compareAtPrice && <p className="text-sm font-bold text-black/35 line-through">{formatARS(product.compareAtPrice)}</p>}
              <p className="display-text text-4xl">{formatARS(product.price)}</p>
            </div>
            <div className="text-right text-xs font-black uppercase text-black/45">
              <p>{content.productLabels.stock} {product.stock}</p>
              {product.stock <= 6 && <p className="mt-1 text-vanta-blue">{content.productLabels.lowStock}</p>}
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-3 text-xs font-black uppercase text-black/45">Talle</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((option) => (
                <button
                  key={option}
                  onClick={() => setSize(option)}
                  className={`h-12 min-w-12 border px-3 font-black transition duration-300 active:scale-95 ${
                    size === option ? "border-black bg-black text-white" : "border-black/10 bg-white text-black hover:-translate-y-0.5 hover:border-vanta-blue"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <button onClick={onAdd} className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 border border-black bg-black px-5 py-4 text-sm font-black uppercase tracking-[0.1em] text-white transition duration-300 active:scale-[0.99] hover:border-vanta-blue hover:bg-vanta-blue hover:text-black">
            <ShoppingBag size={19} />
            {content.productLabels.addToCart}
          </button>

          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {infoItems.map(([Icon, title, text]) => (
              <div key={title} className="border border-black/10 p-4">
                <Icon className="text-vanta-blue" size={20} />
                <p className="mt-3 text-xs font-black uppercase">{title}</p>
                <p className="mt-2 text-xs leading-5 text-black/55">{text}</p>
              </div>
            ))}
          </div>

          {relatedProducts.length > 0 && (
            <div className="mt-7 border-t border-black/10 pt-6">
              <h3 className="display-text text-2xl">{content.productSections.related}</h3>
              <div className="mt-4 grid gap-3">
                {relatedProducts.slice(0, 3).map((related) => (
                  <button key={related.id} onClick={() => addRelatedToCart(related)} className="grid grid-cols-[64px_minmax(0,1fr)] items-center gap-3 border border-black/10 p-2 text-left transition duration-300 hover:border-vanta-blue hover:bg-black hover:text-white sm:grid-cols-[72px_1fr_auto]">
                    <img src={related.images[0]} alt={related.name} className="h-16 w-full object-cover" />
                    <span className="text-sm font-black uppercase">{related.name}</span>
                    <span className="col-start-2 text-sm font-black sm:col-start-auto">{formatARS(related.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  function addRelatedToCart(related: Product) {
    const firstSize = related.sizes[0] || "40";
    addItem(related, firstSize);
  }
}
