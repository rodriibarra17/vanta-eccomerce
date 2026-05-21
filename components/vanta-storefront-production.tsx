"use client";

import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  CreditCard,
  Filter,
  LockKeyhole,
  PackageCheck,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Trophy,
  X
} from "lucide-react";
import { type ReactNode, useEffect, useMemo, useState } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Logo } from "@/components/logo";
import { ProductCard } from "@/components/product-card";
import { SiteHeader } from "@/components/site-header";
import { TournamentCarousel } from "@/components/tournament-carousel";
import { useWorldMode } from "@/components/world-mode-provider";
import { restoreFromStorage, storageKeys } from "@/lib/admin-store";
import { formatARS } from "@/lib/format";
import { defaultContent, mergeContent } from "@/lib/site-content";
import { brandLogos, brands, products as defaultProducts, tournaments as defaultTournaments } from "@/lib/vanta-data";
import type { Product, SiteContent, Tournament } from "@/lib/types";

const categoryValues = ["Todos", "Futbol 11", "Futbol 5", "Futsal"] as const;
const brandFilterValues = ["Todos", "Nike", "Adidas", "Puma", "Umbro", "New Balance"] as const;
const sizeFilterValues = ["Todos", "38", "39", "40", "41", "42", "43", "44"] as const;
const statusFilterValues = ["Todos", "Nuevos", "Oferta", "Destacados"] as const;
const stockFilterValues = ["Todos", "Disponibles", "Últimas unidades"] as const;
const sortValues = ["Más nuevos", "Precio menor a mayor", "Precio mayor a menor", "Más vendidos", "Destacados"] as const;
const productPageSize = 6;
const footerNavigation = [
  { label: "Botines", href: "/#productos" },
  { label: "Ofertas", href: "/#ofertas" },
  { label: "Torneos", href: "/#torneos" },
  { label: "Marcas", href: "/#marcas" },
  { label: "Contacto", href: "https://wa.me/5491130676740?text=Hola%20VANTA%2C%20quiero%20info%20sobre%20estos%20botines." }
];
const footerInfo = [
  { label: "¿Cómo comprar?", href: "/info/como-comprar" },
  { label: "Envíos", href: "/info/envios" },
  { label: "Medios de pago", href: "/info/medios-de-pago" },
  { label: "Preguntas frecuentes", href: "/info/preguntas-frecuentes" },
  { label: "Guía de talles", href: "/info/guia-de-talles" }
];
const footerLegal = [
  { label: "Términos y condiciones", href: "/legal/terminos-y-condiciones" },
  { label: "Términos legales", href: "/legal/terminos-legales" },
  { label: "Política de privacidad", href: "/legal/politica-de-privacidad" },
  { label: "Política de cambios", href: "/legal/politica-de-cambios" },
  { label: "Política de reembolsos", href: "/legal/politica-de-reembolsos" }
];
const defaultFooterSocials = [
  {
    label: "Instagram VANTA",
    href: "https://www.instagram.com/vanta.fc/?utm_source=ig_web_button_share_sheet",
    icon: "/images/instagram.png"
  },
  {
    label: "WhatsApp VANTA",
    href: "https://wa.me/5491130676740?text=Hola%20VANTA%2C%20quiero%20info%20sobre%20estos%20botines.",
    icon: "/images/whatsapp.png"
  }
];

export function VantaStorefrontProduction() {
  const [category, setCategory] = useState<(typeof categoryValues)[number]>("Todos");
  const [brandFilter, setBrandFilter] = useState<(typeof brandFilterValues)[number]>("Todos");
  const [sizeFilter, setSizeFilter] = useState<(typeof sizeFilterValues)[number]>("Todos");
  const [statusFilter, setStatusFilter] = useState<(typeof statusFilterValues)[number]>("Todos");
  const [stockFilter, setStockFilter] = useState<(typeof stockFilterValues)[number]>("Todos");
  const [sortBy, setSortBy] = useState<(typeof sortValues)[number]>("Más nuevos");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(productPageSize);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [storeProducts, setStoreProducts] = useState<Product[]>(defaultProducts);
  const [storeTournaments, setStoreTournaments] = useState<Tournament[]>(defaultTournaments);
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const { active } = useWorldMode();

  useEffect(() => {
    setStoreProducts(restoreFromStorage(storageKeys.products, defaultProducts).filter((product) => product.brand !== "Mizuno" && !product.hidden));
    setStoreTournaments(restoreFromStorage(storageKeys.tournaments, defaultTournaments));
    setContent(mergeContent(restoreFromStorage(storageKeys.content, defaultContent)));
  }, []);

  useEffect(() => {
    setVisibleCount(productPageSize);
  }, [brandFilter, category, searchQuery, sizeFilter, sortBy, statusFilter, stockFilter]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return [...storeProducts]
      .filter((product) => category === "Todos" || product.category === category)
      .filter((product) => brandFilter === "Todos" || product.brand === brandFilter)
      .filter((product) => sizeFilter === "Todos" || product.sizes.includes(sizeFilter))
      .filter((product) => {
        if (statusFilter === "Nuevos") return product.badges.includes("Nuevo");
        if (statusFilter === "Oferta") return product.badges.includes("Oferta");
        if (statusFilter === "Destacados") return product.featured || product.badges.includes("Destacado");
        return true;
      })
      .filter((product) => {
        if (stockFilter === "Disponibles") return product.stock > 0;
        if (stockFilter === "Últimas unidades") return product.stock > 0 && product.stock <= 6;
        return true;
      })
      .filter((product) => {
        if (!query) return true;
        return `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase().includes(query);
      })
      .sort((a, b) => {
        if (sortBy === "Precio menor a mayor") return a.price - b.price;
        if (sortBy === "Precio mayor a menor") return b.price - a.price;
        if (sortBy === "Más vendidos") return b.added - a.added;
        if (sortBy === "Destacados") return Number(b.featured || b.badges.includes("Destacado")) - Number(a.featured || a.badges.includes("Destacado"));
        return Number(b.badges.includes("Nuevo")) - Number(a.badges.includes("Nuevo")) || b.added - a.added;
      });
  }, [brandFilter, category, searchQuery, sizeFilter, sortBy, statusFilter, stockFilter, storeProducts]);

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const searchResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return storeProducts
      .filter((product) => `${product.name} ${product.brand} ${product.category} ${product.description}`.toLowerCase().includes(query))
      .slice(0, 5);
  }, [searchQuery, storeProducts]);
  const activeFilterCount = [brandFilter, sizeFilter, statusFilter, stockFilter].filter((item) => item !== "Todos").length + (category !== "Todos" ? 1 : 0);
  const featured = storeProducts.filter((product) => product.featured);
  const offers = storeProducts.filter((product) => product.badges.includes("Oferta"));
  const newProducts = storeProducts.filter((product) => product.badges.includes("Nuevo"));
  const related = [...storeProducts].sort((a, b) => b.added + b.views - (a.added + a.views)).slice(0, 3);
  const whatsappHref = `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5491130676740"}?text=${encodeURIComponent(content.whatsapp.directMessage)}`;
  const footerSocials = [
    {
      ...defaultFooterSocials[0],
      icon: content.footer.instagramIcon || defaultFooterSocials[0].icon
    },
    {
      ...defaultFooterSocials[1],
      icon: content.footer.whatsappIcon || defaultFooterSocials[1].icon,
      href: whatsappHref
    },
    ...(content.footer.tiktok
      ? [{
          label: "TikTok VANTA",
          href: content.footer.tiktok,
          icon: content.footer.tiktokIcon || "/images/tiktok.png"
        }]
      : [])
  ];

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-[var(--vanta-bg)] pb-24 antialiased sm:pb-0">
      <SiteHeader content={content.nav} />

      <section className="relative min-h-[100dvh] w-full overflow-hidden pt-28 text-white sm:pt-40 lg:pt-44">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_25%,rgba(85,199,255,0.16),transparent_28%),radial-gradient(circle_at_12%_82%,rgba(255,255,255,0.08),transparent_24%),linear-gradient(125deg,#000_0%,#030303_52%,#06131a_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.18),transparent_46%,rgba(0,0,0,0.34))]" />
        {active && <div className="absolute inset-0 bg-[linear-gradient(110deg,rgba(85,199,255,0.28),rgba(255,255,255,0.2),transparent)]" />}
        <div className="relative mx-auto grid w-full max-w-7xl gap-12 px-4 pb-20 pt-10 sm:gap-16 sm:px-7 sm:pb-28 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.72fr)] lg:gap-20 lg:px-10 lg:pb-24 lg:pt-28 xl:gap-24">
          <div className="premium-rise relative z-10 flex flex-col justify-center lg:min-h-[680px]">
            <div className="mb-8 flex w-fit max-w-full items-center gap-3 border-b border-vanta-blue/45 pb-3 text-[0.68rem] font-black uppercase tracking-[0.18em] text-vanta-blue/90 sm:mb-10 sm:text-[0.7rem] sm:tracking-[0.24em]">
              <span className="h-2 w-2 bg-vanta-blue" />
              {content.hero.eyebrow}
            </div>
            <h1 className="display-text max-w-[960px] break-words text-5xl leading-[0.86] sm:text-8xl sm:leading-[0.8] lg:text-[8.75rem] xl:text-[10.25rem]">
              {content.hero.title}
            </h1>
            <p className="mt-7 max-w-lg text-base font-semibold leading-7 text-white/62 sm:mt-10 sm:text-xl sm:leading-8 lg:text-2xl lg:leading-9">
              {content.hero.subtitle}
            </p>
            <div className="mt-9 grid gap-3 sm:mt-12 sm:flex sm:gap-4">
              <a
                href="#productos"
                className="inline-flex min-h-14 w-full items-center justify-center gap-2 border border-vanta-blue bg-vanta-blue px-5 py-4 text-sm font-black uppercase tracking-[0.1em] text-black shadow-[0_18px_40px_rgba(85,199,255,0.18)] transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_24px_52px_rgba(255,255,255,0.14)] active:translate-y-0 sm:w-auto sm:px-7 sm:tracking-[0.12em]"
              >
                {content.hero.primaryCta}
                <ArrowRight size={18} />
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-14 w-full items-center justify-center border border-white/16 bg-white/[0.02] px-5 py-4 text-sm font-black uppercase tracking-[0.1em] text-white/86 transition duration-300 hover:-translate-y-0.5 hover:border-vanta-blue hover:bg-vanta-blue/[0.06] hover:text-white active:translate-y-0 sm:w-auto sm:px-7 sm:tracking-[0.12em]"
              >
                {content.hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="relative min-h-[300px] w-full lg:min-h-[680px]">
            <div className="absolute -right-6 top-0 z-10 w-full opacity-90 transition duration-700 hover:opacity-100 sm:-right-8 sm:w-[92%] lg:-right-12 lg:top-10">
              <img
                src={storeProducts[0]?.images[0] || "/images/hero-product.png"}
                alt={content.hero.imageAlt}
                className="h-[300px] w-full object-contain drop-shadow-[0_36px_86px_rgba(85,199,255,0.2)] transition duration-700 hover:scale-[1.015] sm:h-[520px] lg:h-[620px]"
              />
            </div>
            <div className="absolute bottom-12 left-0 z-20 hidden w-[62%] border-l border-vanta-blue/60 bg-black/38 p-5 backdrop-blur-md transition duration-300 hover:border-vanta-blue sm:block">
              <div className="flex items-center justify-between gap-4">
                <Logo compact />
                <div className="text-right">
                  <p className="text-xs font-black uppercase text-vanta-blue">{content.hero.packEyebrow}</p>
                  <p className="display-text text-2xl">{content.hero.packTitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative border-y border-white/8 bg-black/96 py-5">
          <div className="animate-marquee whitespace-nowrap text-sm font-black uppercase text-white/60 [animation-duration:34s]">
            {[...brands, ...brands, ...brands].map((brand, index) => (
              <span key={`${brand}-${index}`} className="mx-8">
                {brand} / {content.hero.marqueeSuffix}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="coleccion" className="bg-white py-24 text-black sm:py-32">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:grid-cols-3 sm:px-7 lg:px-10">
          {content.collectionCards.map((item) => (
            <a key={item.title} href="#productos" className="group border-b border-black/12 py-8 transition duration-300 hover:-translate-y-1 hover:border-vanta-blue">
              <p className="display-text text-3xl sm:text-4xl">{item.title}</p>
              <p className="mt-4 text-sm leading-6 opacity-60">{item.text}</p>
              <ArrowRight className="mt-8 transition duration-300 group-hover:translate-x-1 group-hover:text-vanta-blue" />
            </a>
          ))}
        </div>
      </section>

      <section id="productos" className="surface-grid bg-black py-24 text-white sm:py-36">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-vanta-blue">{content.catalog.eyebrow}</p>
              <h2 className="display-text mt-4 break-words text-4xl sm:text-7xl">{content.catalog.title}</h2>
            </div>
            <div className="flex items-center gap-3 text-sm font-black uppercase text-white/58">
              <SlidersHorizontal size={18} className="text-vanta-blue" />
              {filteredProducts.length} productos
            </div>
          </div>

          <div className="mt-10 flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
            {categoryValues.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`min-h-12 whitespace-nowrap border px-5 py-3 text-xs font-black uppercase tracking-[0.12em] transition duration-300 ${
                  category === item ? "border-vanta-blue bg-vanta-blue text-black shadow-[0_14px_34px_rgba(85,199,255,0.16)]" : "border-white/12 bg-white/[0.02] text-white/64 hover:-translate-y-0.5 hover:border-vanta-blue hover:text-white"
                }`}
              >
                {item === "Todos" ? content.catalog.allFilter : item}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-3 lg:grid-cols-[minmax(0,1fr)_220px_auto] lg:items-start">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35" size={18} />
              <input
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Buscar por nombre, marca, categoría o modelo"
                className="h-14 w-full border border-white/12 bg-white/[0.035] pl-12 pr-4 text-sm font-bold text-white outline-none transition duration-300 placeholder:text-white/32 focus:border-vanta-blue"
              />
              {searchResults.length > 0 && (
                <div className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden border border-white/10 bg-zinc-950 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => setSearchQuery(product.name)}
                      className="grid w-full grid-cols-[56px_minmax(0,1fr)_auto] items-center gap-3 border-b border-white/8 p-3 text-left transition duration-300 last:border-b-0 hover:bg-white/[0.04]"
                    >
                      <img src={product.images[0]} alt="" className="h-12 w-14 object-cover" />
                      <span>
                        <span className="block text-xs font-black uppercase text-vanta-blue">{product.brand}</span>
                        <span className="block truncate text-sm font-black uppercase text-white">{product.name}</span>
                      </span>
                      <span className="text-xs font-black text-white/52">{formatARS(product.price)}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as (typeof sortValues)[number])}
              className="h-14 border border-white/12 bg-black px-4 text-sm font-black uppercase text-white outline-none transition duration-300 focus:border-vanta-blue"
              aria-label="Ordenar productos"
            >
              {sortValues.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>

            <button
              onClick={() => setFiltersOpen(true)}
              className="inline-flex h-14 items-center justify-center gap-2 border border-white/12 bg-white/[0.035] px-5 text-sm font-black uppercase tracking-[0.1em] text-white transition duration-300 hover:border-vanta-blue lg:hidden"
            >
              <Filter size={17} /> Filtros {activeFilterCount > 0 && `(${activeFilterCount})`}
            </button>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
            <aside className="hidden h-fit border border-white/10 bg-white/[0.025] p-4 lg:block">
              <CatalogFilters
                brandFilter={brandFilter}
                setBrandFilter={setBrandFilter}
                sizeFilter={sizeFilter}
                setSizeFilter={setSizeFilter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                stockFilter={stockFilter}
                setStockFilter={setStockFilter}
                resetFilters={() => {
                  setCategory("Todos");
                  setBrandFilter("Todos");
                  setSizeFilter("Todos");
                  setStatusFilter("Todos");
                  setStockFilter("Todos");
                  setSearchQuery("");
                }}
              />
            </aside>

            <div>
              {visibleProducts.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {visibleProducts.map((product, index) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      labels={content.productLabels}
                      content={content}
                      relatedProducts={related.filter((item) => item.id !== product.id)}
                      priority={index < 2}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid min-h-72 place-items-center border border-dashed border-white/14 p-8 text-center">
                  <div>
                    <p className="display-text text-3xl">Sin resultados</p>
                    <p className="mt-3 text-sm leading-6 text-white/52">Probá limpiar filtros o buscar otra marca/modelo.</p>
                  </div>
                </div>
              )}

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 flex justify-center">
                  <button
                    onClick={() => setVisibleCount((count) => count + productPageSize)}
                    className="inline-flex min-h-13 items-center justify-center border border-white bg-white px-6 py-4 text-sm font-black uppercase tracking-[0.1em] text-black transition duration-300 hover:-translate-y-0.5 hover:border-vanta-blue hover:bg-vanta-blue"
                  >
                    Cargar más
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {filtersOpen && (
          <div className="fixed inset-0 z-[75] bg-black/70 backdrop-blur-sm lg:hidden" onClick={() => setFiltersOpen(false)}>
            <div className="absolute bottom-0 left-0 right-0 max-h-[86dvh] overflow-y-auto bg-zinc-950 p-5 text-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
              <div className="mb-5 flex items-center justify-between">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-vanta-blue">Filtros</p>
                <button onClick={() => setFiltersOpen(false)} className="grid h-11 w-11 place-items-center border border-white/10" aria-label="Cerrar filtros">
                  <X size={18} />
                </button>
              </div>
              <CatalogFilters
                brandFilter={brandFilter}
                setBrandFilter={setBrandFilter}
                sizeFilter={sizeFilter}
                setSizeFilter={setSizeFilter}
                statusFilter={statusFilter}
                setStatusFilter={setStatusFilter}
                stockFilter={stockFilter}
                setStockFilter={setStockFilter}
                resetFilters={() => {
                  setCategory("Todos");
                  setBrandFilter("Todos");
                  setSizeFilter("Todos");
                  setStatusFilter("Todos");
                  setStockFilter("Todos");
                  setSearchQuery("");
                }}
              />
            </div>
          </div>
        )}
      </section>

      <ProductStrip id="destacados" title={content.productSections.featured} products={featured} content={content} />
      <ProductStrip id="ultimos" title={content.productSections.latest} products={newProducts} content={content} light />
      <ProductStrip id="ofertas" title={content.productSections.offers} products={offers} content={content} />
      <ProductStrip id="relacionados" title={content.productSections.related} products={related} content={content} light />

      <section id="marcas" className="bg-white py-24 text-black sm:py-36">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-vanta-blue">{content.brands.eyebrow}</p>
              <h2 className="display-text mt-4 break-words text-4xl sm:text-7xl">{content.brands.title}</h2>
            </div>
            <p className="text-lg leading-8 text-black/58">{content.brands.text}</p>
          </div>
          <BrandMarquee />
        </div>
      </section>

      <section className="bg-black py-24 text-white sm:py-32">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-7 lg:grid-cols-4 lg:px-10">
          {content.benefits.map((benefit, index) => {
            const icons = [Truck, CreditCard, ShieldCheck, PackageCheck];
            const Icon = icons[index] || PackageCheck;
            return (
              <div key={benefit.title} className="border-b border-white/10 py-8 transition duration-300 hover:-translate-y-1 hover:border-vanta-blue/55">
                <Icon className="text-vanta-blue" />
                <h3 className="mt-6 font-black uppercase">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/52">{benefit.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section id="torneos" className="bg-white py-24 text-black sm:py-36">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-vanta-blue">
                <Trophy size={18} /> {content.tournaments.eyebrow}
              </p>
              <h2 className="display-text mt-4 break-words text-4xl sm:text-7xl">{content.tournaments.title}</h2>
            </div>
            <p className="max-w-xl text-lg leading-8 text-black/58">{content.tournaments.text}</p>
          </div>
          <TournamentCarousel tournaments={storeTournaments} />
        </div>
      </section>

      <section className="bg-white py-24 text-black sm:py-32">
        <div className="mx-auto grid w-full max-w-7xl gap-12 border-y border-black/10 px-4 py-14 sm:px-7 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:px-10">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-vanta-blue">{content.conversion.eyebrow}</p>
            <h2 className="display-text mt-4 break-words text-4xl sm:text-7xl">{content.conversion.title}</h2>
            <p className="mt-5 text-sm font-black uppercase text-black/50">Pagas como quieras</p>
          </div>
          <div className="grid gap-5 text-sm font-black uppercase sm:grid-cols-3 sm:items-center">
            <span className="inline-flex items-center gap-2 text-black/70"><CreditCard size={17} /> {content.conversion.mercadoPago}</span>
            <span className="inline-flex items-center gap-2 text-black/70"><Banknote size={17} /> {content.conversion.transfer}</span>
            <span className="inline-flex items-center gap-2 text-black/70"><BadgeCheck size={17} /> {content.conversion.cash}</span>
          </div>
        </div>
      </section>

      <footer id="footer" className="relative overflow-hidden bg-[linear-gradient(132deg,#fff_0%,#f7f9fa_58%,#edf4f7_100%)] px-4 py-24 text-black sm:px-7 lg:px-10">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(85,199,255,0.42),transparent)]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-16 lg:grid-cols-[1.05fr_1.35fr] xl:gap-24">
            <div>
              <Logo footer dark />
              <p className="mt-10 max-w-xl whitespace-pre-line text-base leading-8 text-black/62">
                {"Botines para los que juegan de verdad.\nNacimos para hacer simple comprar botines.\nElegís, hablás y jugás."}
              </p>

              <div className="mt-10 flex items-center gap-5">
                {footerSocials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className="group relative grid h-14 w-14 place-items-center rounded-full bg-black/[0.035] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_14px_30px_rgba(0,0,0,0.1)]"
                  >
                    <span className="absolute inset-0 rounded-full border border-black/10 transition duration-300 group-hover:border-vanta-blue/45" />
                    <img src={social.icon} alt="" className="relative h-7 w-7 object-contain opacity-80 transition duration-300 group-hover:scale-105 group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid gap-12 sm:grid-cols-3">
              <FooterColumn title="Navegación">
                {footerNavigation.map((item) => (
                  <FooterLink key={item.label} href={item.href}>
                    {item.label}
                  </FooterLink>
                ))}
              </FooterColumn>

              <FooterColumn title="Información">
                {footerInfo.map((item) => (
                  <FooterLink key={item.href} href={item.href}>
                    {item.label}
                  </FooterLink>
                ))}
              </FooterColumn>

              <FooterColumn title="Legal">
                {footerLegal.map((item) => (
                  <FooterLink key={item.href} href={item.href}>
                    {item.label}
                  </FooterLink>
                ))}
              </FooterColumn>
            </div>
          </div>

          <div className="mt-16 grid gap-8 border-y border-black/10 py-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="bg-black/[0.025] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)] ring-1 ring-black/8">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-vanta-blue">Sitio ilustrativo</p>
              <p className="mt-4 text-sm leading-7 text-black/62">
                Esta web funciona de manera ilustrativa. No se realizan cobros reales ni procesos automáticos de compra.
              </p>
            </div>

            <div className="grid gap-4 text-sm font-black uppercase tracking-[0.1em] text-black/66 sm:grid-cols-2 lg:justify-items-end">
              <span className="inline-flex items-center gap-3">
                <ShieldCheck size={18} className="text-vanta-blue" />
                Compra 100% segura
              </span>
              <span className="inline-flex items-center gap-3">
                <LockKeyhole size={18} className="text-vanta-blue" />
                Tus datos protegidos
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 text-sm text-black/50 lg:flex-row lg:items-center lg:justify-between">
            <p>© 2025 VANTA. Todos los derechos reservados.</p>
            <p>
              Sitio creado por{" "}
              <a
                href="https://consultorahunters.com"
                target="_blank"
                rel="noreferrer"
                className="font-black text-black transition duration-300 hover:text-vanta-blue"
              >
                Consultora Hunters
              </a>
            </p>
          </div>
        </div>
      </footer>

      <CartDrawer content={content.whatsapp} />
      <FloatingWhatsApp content={content.whatsapp} />
    </main>
  );
}

function CatalogFilters({
  brandFilter,
  setBrandFilter,
  sizeFilter,
  setSizeFilter,
  statusFilter,
  setStatusFilter,
  stockFilter,
  setStockFilter,
  resetFilters
}: {
  brandFilter: (typeof brandFilterValues)[number];
  setBrandFilter: (value: (typeof brandFilterValues)[number]) => void;
  sizeFilter: (typeof sizeFilterValues)[number];
  setSizeFilter: (value: (typeof sizeFilterValues)[number]) => void;
  statusFilter: (typeof statusFilterValues)[number];
  setStatusFilter: (value: (typeof statusFilterValues)[number]) => void;
  stockFilter: (typeof stockFilterValues)[number];
  setStockFilter: (value: (typeof stockFilterValues)[number]) => void;
  resetFilters: () => void;
}) {
  return (
    <div className="grid gap-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-vanta-blue">Filtros</p>
        <button onClick={resetFilters} className="text-xs font-black uppercase text-white/42 transition hover:text-white">
          Limpiar
        </button>
      </div>

      <FilterGroup title="Marca">
        {brandFilterValues.map((item) => (
          <FilterPill key={item} active={brandFilter === item} onClick={() => setBrandFilter(item)}>
            {item}
          </FilterPill>
        ))}
      </FilterGroup>

      <FilterGroup title="Talle">
        {sizeFilterValues.map((item) => (
          <FilterPill key={item} active={sizeFilter === item} onClick={() => setSizeFilter(item)}>
            {item}
          </FilterPill>
        ))}
      </FilterGroup>

      <FilterGroup title="Estado">
        {statusFilterValues.map((item) => (
          <FilterPill key={item} active={statusFilter === item} onClick={() => setStatusFilter(item)}>
            {item}
          </FilterPill>
        ))}
      </FilterGroup>

      <FilterGroup title="Stock">
        {stockFilterValues.map((item) => (
          <FilterPill key={item} active={stockFilter === item} onClick={() => setStockFilter(item)}>
            {item}
          </FilterPill>
        ))}
      </FilterGroup>
    </div>
  );
}

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-3 text-[0.68rem] font-black uppercase tracking-[0.16em] text-white/42">{title}</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-2">{children}</div>
    </div>
  );
}

function FilterPill({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex h-11 w-full min-w-0 items-center justify-center border px-3 py-0 text-center text-xs font-black uppercase leading-none transition duration-300 ${
        active
          ? "border-vanta-blue bg-vanta-blue text-black"
          : "border-white/10 bg-white/[0.025] text-white/58 hover:-translate-y-0.5 hover:border-vanta-blue/70 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

function BrandMarquee() {
  const repeatedBrands = [...brands, ...brands, ...brands, ...brands];

  return (
    <div className="mt-16 overflow-hidden py-10">
      <div className="pause-on-hover flex w-max animate-marquee items-center gap-20 whitespace-nowrap [animation-duration:42s]">
        {repeatedBrands.map((brand, index) => (
          <div key={`${brand}-${index}`} className="group grid h-20 w-44 place-items-center">
            <img
              src={brandLogos[brand]}
              alt={brand}
              className="max-h-12 max-w-36 object-contain opacity-70 grayscale transition duration-300 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0 group-hover:drop-shadow-[0_0_18px_rgba(85,199,255,0.45)]"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductStrip({
  id,
  title,
  products,
  content,
  light = false
}: {
  id: string;
  title: string;
  products: Product[];
  content: SiteContent;
  light?: boolean;
}) {
  if (!products.length) return null;

  return (
    <section id={id} className={`${light ? "bg-white text-black" : "bg-black text-white"} py-24 sm:py-32`}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-7 lg:px-10">
        <div className="flex items-center justify-between gap-6">
          <h2 className="display-text break-words text-4xl sm:text-6xl">{title}</h2>
          <a href="#productos" className={`hidden items-center gap-2 text-sm font-black uppercase tracking-[0.12em] transition duration-300 hover:translate-x-1 sm:inline-flex ${light ? "text-black hover:text-vanta-blue" : "text-white hover:text-vanta-blue"}`}>
            {content.productSections.viewAll} <ArrowRight size={18} />
          </a>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} labels={content.productLabels} content={content} relatedProducts={products.filter((item) => item.id !== product.id).slice(0, 3)} light={light} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FooterColumn({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="text-xs font-black uppercase tracking-[0.24em] text-vanta-blue">{title}</h3>
      <div className="mt-6 grid gap-4 text-sm font-bold text-black/58">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="w-fit transition duration-300 hover:translate-x-1 hover:text-black"
    >
      {children}
    </a>
  );
}
