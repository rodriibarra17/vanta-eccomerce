"use client";

import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CreditCard,
  PackageCheck,
  ShieldCheck,
  Truck,
  Trophy
} from "lucide-react";
import { useMemo, useState } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { Logo } from "@/components/logo";
import { ProductCard } from "@/components/product-card";
import { SiteHeader } from "@/components/site-header";
import { useWorldMode } from "@/components/world-mode-provider";
import { banners, brands, products, tournaments } from "@/lib/vanta-data";
import { defaultContent } from "@/lib/site-content";

const categories = ["Todos", "Futbol 11", "Futbol 5", "Futsal"] as const;

export function VantaStorefront() {
  const [category, setCategory] = useState<(typeof categories)[number]>("Todos");
  const { active } = useWorldMode();

  const filteredProducts = useMemo(
    () => products.filter((product) => category === "Todos" || product.category === category),
    [category]
  );
  const featured = products.filter((product) => product.featured);
  const offers = products.filter((product) => product.badges.includes("Oferta"));
  const newProducts = products.filter((product) => product.badges.includes("Nuevo"));

  return (
    <main className="min-h-screen overflow-hidden bg-[var(--vanta-bg)]">
      <SiteHeader content={defaultContent.nav} />

      <section className="surface-grid relative min-h-[94dvh] overflow-hidden pt-28 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_24%,rgba(85,199,255,0.35),transparent_26%),linear-gradient(120deg,#000_0%,#070707_48%,#0d2230_100%)]" />
        {active && <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(85,199,255,0.28),rgba(255,255,255,0.2),transparent)]" />}
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 pb-10 pt-10 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8 lg:pt-20">
          <div className="flex flex-col justify-center">
            <div className="mb-8 flex w-fit items-center gap-3 border border-white/15 bg-white/5 px-3 py-2 text-xs font-black uppercase text-vanta-blue">
              <span className="h-2 w-2 bg-vanta-blue" />
              Drop Argentina 2026
            </div>
            <h1 className="display-text max-w-4xl text-[clamp(3.1rem,10vw,8.6rem)] leading-[0.86]">
              Domina la cancha.
            </h1>
            <p className="mt-6 max-w-xl text-lg font-semibold leading-8 text-white/72 sm:text-xl">
              Botines premium para jugadores reales. Seleccion curada, precio accesible y compra directa por WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#productos"
                className="inline-flex items-center justify-center gap-2 bg-vanta-blue px-6 py-4 font-black uppercase text-black transition hover:bg-white"
              >
                Comprar ahora
                <ArrowRight size={18} />
              </a>
              <a
                href="#coleccion"
                className="inline-flex items-center justify-center border border-white/18 px-6 py-4 font-black uppercase text-white transition hover:border-vanta-blue hover:text-vanta-blue"
              >
                Ver coleccion
              </a>
            </div>
          </div>

          <div className="relative min-h-[520px] lg:min-h-[660px]">
            <div className="absolute right-0 top-2 z-10 w-[82%] border border-white/10 bg-white/[0.04] p-3 shadow-glow">
              <img
                src={products[0].images[0]}
                alt="Botines VANTA destacados"
                className="h-[400px] w-full object-cover sm:h-[520px]"
              />
            </div>
            <div className="absolute bottom-6 left-0 z-20 w-[68%] border border-vanta-blue/40 bg-black p-4 shadow-hard">
              <div className="flex items-center justify-between gap-4">
                <Logo compact />
                <div className="text-right">
                  <p className="text-xs font-black uppercase text-vanta-blue">Pack preview</p>
                  <p className="display-text text-2xl">VANTA BOX</p>
                </div>
              </div>
              <div className="mt-5 h-24 border border-white/10 bg-[linear-gradient(135deg,#050505,#101010_45%,#55c7ff_46%,#55c7ff_56%,#050505_57%)]" />
            </div>
          </div>
        </div>
        <div className="relative border-y border-white/10 bg-black py-3">
          <div className="animate-marquee whitespace-nowrap text-sm font-black uppercase text-white/75">
            {[...brands, ...brands, ...brands].map((brand, index) => (
              <span key={`${brand}-${index}`} className="mx-8">
                {brand} / VANTA verified / Botines Argentina
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="coleccion" className="bg-white py-14 text-black">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            ["Futbol 11", "Pasto natural, velocidad y traccion profesional."],
            ["Futbol 5", "Sintetico, barrio, durabilidad y agarre."],
            ["Futsal", "Indoor, control bajo suela y reaccion corta."]
          ].map(([title, text]) => (
            <a key={title} href="#productos" className="group border border-black/10 p-6 transition hover:bg-black hover:text-white">
              <p className="display-text text-3xl">{title}</p>
              <p className="mt-3 text-sm leading-6 opacity-65">{text}</p>
              <ArrowRight className="mt-6 transition group-hover:text-vanta-blue" />
            </a>
          ))}
        </div>
      </section>

      <section id="productos" className="surface-grid bg-black py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-sm font-black uppercase text-vanta-blue">Catalogo inicial</p>
              <h2 className="display-text mt-3 text-4xl sm:text-6xl">Botines VANTA</h2>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
              {categories.map((item) => (
                <button
                  key={item}
                  onClick={() => setCategory(item)}
                  className={`whitespace-nowrap border px-4 py-3 text-sm font-black uppercase transition ${
                    category === item ? "border-vanta-blue bg-vanta-blue text-black" : "border-white/12 text-white/70 hover:border-vanta-blue"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} labels={defaultContent.productLabels} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      <ProductStrip id="destacados" title="Productos destacados" products={featured} />
      <ProductStrip id="ultimos" title="Ultimos ingresos" products={newProducts} light />
      <ProductStrip id="ofertas" title="Ofertas activas" products={offers} />

      <section id="marcas" className="bg-white py-20 text-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1fr] lg:items-end">
            <div>
              <p className="text-sm font-black uppercase text-vanta-blue">Marcas destacadas</p>
              <h2 className="display-text mt-3 text-4xl sm:text-6xl">Grandes nombres, compra simple.</h2>
            </div>
            <p className="text-lg leading-8 text-black/62">
              VANTA nace como tienda multi-marca para botines y queda preparada para sumar camisetas, ropa urbana, buzos, accesorios y marca propia.
            </p>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {brands.map((brand) => (
              <div key={brand} className="grid h-28 place-items-center border border-black/10 bg-black text-center">
                <span className="display-text text-lg text-white">{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            [Truck, "Envios", "CABA y GBA con coordinacion directa."],
            [CreditCard, "Pagos", "Mercado Pago, transferencia y efectivo."],
            [ShieldCheck, "Garantia", "Productos verificados antes de entregar."],
            [PackageCheck, "Stock real", "Talles visibles y reposicion escalable."]
          ].map(([Icon, title, text]) => (
            <div key={String(title)} className="border border-white/10 p-6">
              <Icon className="text-vanta-blue" />
              <h3 className="mt-5 font-black uppercase">{title as string}</h3>
              <p className="mt-2 text-sm leading-6 text-white/55">{text as string}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="torneos" className="bg-white py-20 text-black">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-black uppercase text-vanta-blue">
                <Trophy size={18} /> Reputacion en cancha
              </p>
              <h2 className="display-text mt-3 text-4xl sm:text-6xl">Torneos donde estamos.</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-black/62">
              Slider editable desde admin para mostrar presencia indirecta, activaciones y comunidad sin prometer sponsors oficiales.
            </p>
          </div>
          <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-4 hide-scrollbar">
            {tournaments.map((tournament) => (
              <article key={tournament.id} className="min-w-[300px] snap-start border border-black/10 bg-black text-white sm:min-w-[420px]">
                <img src={tournament.image} alt={tournament.name} className="h-60 w-full object-cover" />
                <div className="p-5">
                  <p className="text-xs font-black uppercase text-vanta-blue">{tournament.location} / {tournament.year}</p>
                  <h3 className="display-text mt-2 text-2xl">{tournament.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">{tournament.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-vanta-blue py-12 text-black">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
          <div>
            <p className="font-black uppercase">Compra sin vueltas</p>
            <h2 className="display-text mt-2 text-4xl sm:text-6xl">Elegis. Agregas. WhatsApp.</h2>
          </div>
          <div className="grid gap-2 text-sm font-black uppercase sm:grid-cols-3">
            <span className="inline-flex items-center gap-2 bg-black px-4 py-3 text-white"><CreditCard size={17} /> Mercado Pago</span>
            <span className="inline-flex items-center gap-2 bg-black px-4 py-3 text-white"><Banknote size={17} /> Transferencia</span>
            <span className="inline-flex items-center gap-2 bg-black px-4 py-3 text-white"><BadgeCheck size={17} /> Efectivo</span>
          </div>
        </div>
      </section>

      <footer className="bg-black px-4 py-12 text-white sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-lg text-sm leading-6 text-white/55">
              Startup deportiva premium argentina enfocada en botines, preparada para crecer hacia indumentaria urbana y marca propia.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {banners.map((banner) => (
              <div key={banner.id} className="border border-white/10 p-4 sm:col-span-2">
                <p className="font-black uppercase text-vanta-blue">{banner.title}</p>
                <p className="mt-2 text-sm text-white/55">{banner.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </footer>

      <CartDrawer content={defaultContent.whatsapp} />
    </main>
  );
}

function ProductStrip({ id, title, products: list, light = false }: { id: string; title: string; products: typeof products; light?: boolean }) {
  return (
    <section id={id} className={`${light ? "bg-white text-black" : "bg-black text-white"} py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <h2 className="display-text text-3xl sm:text-5xl">{title}</h2>
          <a href="#productos" className={`hidden items-center gap-2 font-black uppercase sm:inline-flex ${light ? "text-black" : "text-white"}`}>
            Ver todos <ArrowRight size={18} />
          </a>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} labels={defaultContent.productLabels} />
          ))}
        </div>
      </div>
    </section>
  );
}
