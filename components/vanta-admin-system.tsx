"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Boxes,
  CalendarDays,
  CheckCircle2,
  Eye,
  FileText,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Package,
  Save,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Trash2,
  Trophy,
  Upload,
  Users
} from "lucide-react";
import { ChangeEvent, DragEvent, FormEvent, useEffect, useMemo, useState } from "react";
import { Logo } from "@/components/logo";
import { useWorldMode } from "@/components/world-mode-provider";
import { acceptedImageTypes, mediaStorageAdapter, optimizeImage } from "@/lib/admin-media";
import { formatARS } from "@/lib/format";
import { normalizeImages, persistToStorage, restoreFromStorage, storageKeys } from "@/lib/admin-store";
import { defaultGoogleSheetsConfig, type GoogleSheetsConfig } from "@/lib/cms-adapters";
import { defaultContent, mergeContent } from "@/lib/site-content";
import { infoPages, legalPages, type StaticPageContent } from "@/lib/static-pages";
import { banners as defaultBanners, products as defaultProducts, tournaments as defaultTournaments } from "@/lib/vanta-data";
import type { Banner, Product, ProductCategory, SiteContent, Tournament, WhatsAppOrder } from "@/lib/types";

const adminUser = process.env.NEXT_PUBLIC_ADMIN_USER || "vanta";
const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "botines2026";
const defaultStaticPages = { info: infoPages, legal: legalPages };

export default function AdminPage() {
  const [logged, setLogged] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [products, setProducts] = useState<Product[]>(defaultProducts);
  const [banners, setBanners] = useState<Banner[]>(defaultBanners);
  const [tournaments, setTournaments] = useState<Tournament[]>(defaultTournaments);
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [staticPages, setStaticPages] = useState(defaultStaticPages);
  const [orders, setOrders] = useState<WhatsAppOrder[]>([]);
  const [sheetsConfig, setSheetsConfig] = useState<GoogleSheetsConfig>(defaultGoogleSheetsConfig);
  const [query, setQuery] = useState("");
  const { config, saveConfig, active } = useWorldMode();

  useEffect(() => {
    setLogged(window.localStorage.getItem(storageKeys.session) === "true");
    setProducts(restoreFromStorage(storageKeys.products, defaultProducts).filter((product) => product.brand !== "Mizuno"));
    setBanners(restoreFromStorage(storageKeys.banners, defaultBanners));
    setTournaments(restoreFromStorage(storageKeys.tournaments, defaultTournaments));
    setContent(mergeContent(restoreFromStorage(storageKeys.content, defaultContent)));
    setStaticPages(restoreFromStorage(storageKeys.staticPages, defaultStaticPages));
    setOrders(restoreFromStorage(storageKeys.orders, []));
    setSheetsConfig(restoreFromStorage(storageKeys.sheetsConfig, defaultGoogleSheetsConfig));
  }, []);

  const stats = useMemo(() => {
    const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
    const totalViews = products.reduce((sum, product) => sum + product.views, 0);
    const totalAdded = products.reduce((sum, product) => sum + product.added, 0);
    const topViewed = [...products].sort((a, b) => b.views - a.views)[0];
    const topAdded = [...products].sort((a, b) => b.added - a.added)[0];
    const lowStock = products.filter((product) => product.stock <= 6).sort((a, b) => a.stock - b.stock);
    const activeTournaments = tournaments.slice(0, 5).length;
    const activeBanners = banners.filter((banner) => banner.active).length;
    const outOfStock = products.filter((product) => product.stock <= 0);
    const featured = products.filter((product) => product.featured || product.badges.includes("Destacado"));
    const whatsappOrders = orders.length;

    return { totalStock, totalViews, totalAdded, topViewed, topAdded, lowStock, activeTournaments, activeBanners, outOfStock, featured, whatsappOrders };
  }, [banners, orders.length, products, tournaments]);

  const filteredProducts = useMemo(
    () => products.filter((product) => `${product.name} ${product.brand} ${product.category}`.toLowerCase().includes(query.toLowerCase())),
    [products, query]
  );

  const onLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const user = String(data.get("user"));
    const password = String(data.get("password"));

    if (user === adminUser && password === adminPassword) {
      window.localStorage.setItem(storageKeys.session, "true");
      document.cookie = `${storageKeys.session}=true; path=/; max-age=2592000; SameSite=Lax`;
      setLogged(true);
      setLoginError("");
      return;
    }

    setLoginError("Usuario o contraseña incorrectos.");
  };

  const saveProducts = () => persistToStorage(storageKeys.products, products.filter((product) => product.brand !== "Mizuno").map((product) => ({ ...product, images: normalizeImages(product.images) })));
  const saveBanners = () => persistToStorage(storageKeys.banners, banners);
  const saveTournaments = () => persistToStorage(storageKeys.tournaments, tournaments.slice(0, 5));
  const saveContent = () => persistToStorage(storageKeys.content, content);
  const saveStaticPages = () => persistToStorage(storageKeys.staticPages, staticPages);
  const saveSheetsConfig = () => persistToStorage(storageKeys.sheetsConfig, sheetsConfig);

  if (!logged) {
    return (
      <main className="grid min-h-screen place-items-center bg-black px-4 text-white">
        <form onSubmit={onLogin} className="w-full max-w-md border border-white/10 bg-white/[0.04] p-6 shadow-glow">
          <Logo />
          <div className="mt-8">
            <p className="inline-flex items-center gap-2 text-sm font-black uppercase text-vanta-blue">
              <Lock size={16} /> Panel oculto
            </p>
            <h1 className="display-text mt-3 text-4xl">Admin VANTA</h1>
            <p className="mt-3 text-sm leading-6 text-white/55">
              {content.admin.loginIntro}
            </p>
          </div>
          <div className="mt-6 grid gap-3">
            <input name="user" placeholder="Usuario" className="h-12 border border-white/10 bg-black px-4 text-white outline-none focus:border-vanta-blue" />
            <input name="password" type="password" placeholder="Contraseña" className="h-12 border border-white/10 bg-black px-4 text-white outline-none focus:border-vanta-blue" />
          </div>
          {loginError && <p className="mt-3 text-sm font-bold text-vanta-blue">{loginError}</p>}
          <button className="mt-6 w-full bg-vanta-blue px-5 py-4 font-black uppercase text-black">Ingresar</button>
          <p className="mt-4 text-xs text-white/35">{content.admin.loginHelp}</p>
        </form>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-100 text-black">
      <header className="sticky top-0 z-30 border-b border-black/10 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/">
            <Logo dark />
          </Link>
          <div className="flex items-center gap-2">
            <span className="hidden border border-black/10 px-3 py-2 text-xs font-black uppercase sm:inline-flex">
              {active ? "Modo Mundial activo" : "Modo VANTA normal"}
            </span>
            <button
              onClick={() => {
                window.localStorage.removeItem(storageKeys.session);
                document.cookie = `${storageKeys.session}=; path=/; max-age=0; SameSite=Lax`;
                setLogged(false);
              }}
              className="grid h-11 w-11 place-items-center bg-black text-white"
              aria-label="Cerrar sesión"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[260px_1fr] lg:px-8">
        <aside className="h-fit border border-black/10 bg-white p-4">
          <nav className="grid gap-2 text-sm font-black uppercase">
            {[
              [Package, "Productos"],
              [FileText, "Content Manager"],
              [ShieldCheck, "Páginas legales"],
              [ImagePlus, "Banners"],
              [Trophy, "Torneos"],
              [Settings2, "Modo Mundial"],
              [SlidersHorizontal, "Google Sheets"],
              [ShoppingBag, "Pedidos"],
              [BarChart3, "Estadisticas"]
            ].map(([Icon, label]) => (
              <a key={String(label)} href={`#${slug(String(label))}`} className="flex items-center gap-3 border border-black/8 px-3 py-3 hover:bg-black hover:text-white">
                <Icon size={17} /> {label as string}
              </a>
            ))}
          </nav>
        </aside>

        <section className="grid gap-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Stat title="Stock total" value={stats.totalStock} icon={<Boxes size={20} />} />
            <Stat title="Pedidos WhatsApp" value={stats.whatsappOrders} icon={<BarChart3 size={20} />} />
            <Stat title="Torneos activos" value={stats.activeTournaments} icon={<Trophy size={20} />} />
            <Stat title="Banners activos" value={stats.activeBanners} icon={<ImagePlus size={20} />} />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Panel title="Producto mas visto" value={stats.topViewed?.name || "-"} detail={`${stats.topViewed?.views || 0} vistas`} />
            <Panel title="Mas agregado" value={stats.topAdded?.name || "-"} detail={`${stats.topAdded?.added || 0} carritos`} />
            <Panel title="Menor stock" value={stats.lowStock[0]?.name || "-"} detail={`${stats.lowStock[0]?.stock || 0} unidades`} />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Panel title="Stock bajo" value={`${stats.lowStock.length} productos`} detail="Umbral: 6 unidades o menos" />
            <Panel title="Agotados" value={`${stats.outOfStock.length} productos`} detail="Ocultalos o reponelos desde Productos" />
            <Panel title="Destacados" value={`${stats.featured.length} productos`} detail="Control visual para secciones premium" />
          </div>

          <AdminBlock id="content-manager" title="Content Manager" action="Guardar textos" onSave={saveContent}>
            <div className="grid gap-6">
              <FieldGroup title="Homepage">
                <TextInput label="Hero eyebrow" value={content.hero.eyebrow} onChange={(value) => setContent({ ...content, hero: { ...content.hero, eyebrow: value } })} />
                <TextInput label="Hero title" value={content.hero.title} onChange={(value) => setContent({ ...content, hero: { ...content.hero, title: value } })} />
                <TextArea label="Hero subtitle" value={content.hero.subtitle} onChange={(value) => setContent({ ...content, hero: { ...content.hero, subtitle: value } })} />
                <TextInput label="CTA principal" value={content.hero.primaryCta} onChange={(value) => setContent({ ...content, hero: { ...content.hero, primaryCta: value } })} />
                <TextInput label="CTA secundario" value={content.hero.secondaryCta} onChange={(value) => setContent({ ...content, hero: { ...content.hero, secondaryCta: value } })} />
                <TextInput label="Slogan marquee" value={content.hero.marqueeSuffix} onChange={(value) => setContent({ ...content, hero: { ...content.hero, marqueeSuffix: value } })} />
              </FieldGroup>

              <FieldGroup title="Navegacion y secciones">
                <TextInput label="Nav productos" value={content.nav.products} onChange={(value) => setContent({ ...content, nav: { ...content.nav, products: value } })} />
                <TextInput label="Nav ofertas" value={content.nav.offers} onChange={(value) => setContent({ ...content, nav: { ...content.nav, offers: value } })} />
                <TextInput label="Catalogo eyebrow" value={content.catalog.eyebrow} onChange={(value) => setContent({ ...content, catalog: { ...content.catalog, eyebrow: value } })} />
                <TextInput label="Catalogo titulo" value={content.catalog.title} onChange={(value) => setContent({ ...content, catalog: { ...content.catalog, title: value } })} />
                <TextInput label="Destacados" value={content.productSections.featured} onChange={(value) => setContent({ ...content, productSections: { ...content.productSections, featured: value } })} />
                <TextInput label="Relacionados" value={content.productSections.related} onChange={(value) => setContent({ ...content, productSections: { ...content.productSections, related: value } })} />
              </FieldGroup>

              <FieldGroup title="Beneficios">
                {content.benefits.map((benefit, index) => (
                  <div key={`${benefit.title}-${index}`} className="grid gap-3 border border-black/10 p-3 md:grid-cols-2">
                    <TextInput label={`Titulo ${index + 1}`} value={benefit.title} onChange={(value) => updateContentArray(content, setContent, "benefits", index, "title", value)} />
                    <TextInput label={`Texto ${index + 1}`} value={benefit.text} onChange={(value) => updateContentArray(content, setContent, "benefits", index, "text", value)} />
                  </div>
                ))}
              </FieldGroup>

              <FieldGroup title="Footer y WhatsApp">
                <TextArea label="Footer descripcion" value={content.footer.description} onChange={(value) => setContent({ ...content, footer: { ...content.footer, description: value } })} />
                <TextInput label="Contacto" value={content.footer.contact} onChange={(value) => setContent({ ...content, footer: { ...content.footer, contact: value } })} />
                <TextInput label="Instagram" value={content.footer.instagram} onChange={(value) => setContent({ ...content, footer: { ...content.footer, instagram: value } })} />
                <TextInput label="TikTok" value={content.footer.tiktok} onChange={(value) => setContent({ ...content, footer: { ...content.footer, tiktok: value } })} />
                <TextArea label="Mensaje flotante WhatsApp" value={content.whatsapp.directMessage} onChange={(value) => setContent({ ...content, whatsapp: { ...content.whatsapp, directMessage: value } })} />
                <TextArea label="Mensaje carrito WhatsApp" value={content.whatsapp.cartIntro} onChange={(value) => setContent({ ...content, whatsapp: { ...content.whatsapp, cartIntro: value } })} />
                <MediaManager
                  label="Icono Instagram"
                  images={content.footer.instagramIcon ? [content.footer.instagramIcon] : []}
                  maxImages={1}
                  onChange={(images) => setContent({ ...content, footer: { ...content.footer, instagramIcon: images[0] || "/images/instagram.png" } })}
                />
                <MediaManager
                  label="Icono WhatsApp"
                  images={content.footer.whatsappIcon ? [content.footer.whatsappIcon] : []}
                  maxImages={1}
                  onChange={(images) => setContent({ ...content, footer: { ...content.footer, whatsappIcon: images[0] || "/images/whatsapp.png" } })}
                />
                <MediaManager
                  label="Icono TikTok"
                  images={content.footer.tiktokIcon ? [content.footer.tiktokIcon] : []}
                  maxImages={1}
                  onChange={(images) => setContent({ ...content, footer: { ...content.footer, tiktokIcon: images[0] || "/images/tiktok.png" } })}
                />
                <MediaManager
                  label="Imagen promocional"
                  images={content.footer.promoImage ? [content.footer.promoImage] : []}
                  maxImages={1}
                  onChange={(images) => setContent({ ...content, footer: { ...content.footer, promoImage: images[0] || "" } })}
                />
              </FieldGroup>
            </div>
          </AdminBlock>

          <AdminBlock id="páginas-legales" title="Páginas informativas y legales" action="Guardar páginas" onSave={saveStaticPages}>
            <div className="grid gap-6">
              <FieldGroup title="Información">
                {Object.entries(staticPages.info).map(([pageSlug, page]) => (
                  <StaticPageEditor
                    key={pageSlug}
                    page={page}
                    onChange={(nextPage) => setStaticPages((current) => ({ ...current, info: { ...current.info, [pageSlug]: nextPage } }))}
                  />
                ))}
              </FieldGroup>
              <FieldGroup title="Legal">
                {Object.entries(staticPages.legal).map(([pageSlug, page]) => (
                  <StaticPageEditor
                    key={pageSlug}
                    page={page}
                    onChange={(nextPage) => setStaticPages((current) => ({ ...current, legal: { ...current.legal, [pageSlug]: nextPage } }))}
                  />
                ))}
              </FieldGroup>
            </div>
          </AdminBlock>

          <AdminBlock id="productos" title="Productos" action="Guardar productos" onSave={saveProducts}>
            <div className="grid gap-4">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar producto, marca o categoría"
                  className="h-12 w-full border border-black/10 px-4 text-sm outline-none focus:border-vanta-blue md:max-w-md"
                />
                <button
                  onClick={() => setProducts((current) => [createProduct(), ...current])}
                  className="inline-flex items-center justify-center gap-2 border border-black bg-black px-4 py-3 text-sm font-black uppercase text-white transition hover:border-vanta-blue hover:bg-vanta-blue hover:text-black"
                >
                  <Package size={16} /> Agregar producto
                </button>
              </div>
              {filteredProducts.map((product) => {
                const index = products.findIndex((item) => item.id === product.id);
                return (
                <div key={product.id} className="grid gap-3 border border-black/10 p-4 xl:grid-cols-[1.1fr_0.7fr_0.5fr_0.5fr]">
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Nombre
                    <input value={product.name} onChange={(event) => updateProduct(index, "name", event.target.value, setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Marca
                    <input value={product.brand} onChange={(event) => updateProduct(index, "brand", event.target.value, setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Categoria
                    <select value={product.category} onChange={(event) => updateProduct(index, "category", event.target.value as ProductCategory, setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black">
                      <option>Futbol 11</option>
                      <option>Futbol 5</option>
                      <option>Futsal</option>
                    </select>
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Precio
                    <input type="number" value={product.price} onChange={(event) => updateProduct(index, "price", Number(event.target.value), setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Precio anterior
                    <input type="number" value={product.compareAtPrice || 0} onChange={(event) => updateProduct(index, "compareAtPrice", Number(event.target.value), setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Stock
                    <input type="number" value={product.stock} onChange={(event) => updateProduct(index, "stock", Number(event.target.value), setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50 xl:col-span-2">
                    Talles
                    <input value={product.sizes.join(", ")} onChange={(event) => updateProduct(index, "sizes", event.target.value.split(",").map((item) => item.trim()), setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <div className="xl:col-span-4">
                    <MediaManager
                      label="Imágenes del producto"
                      images={product.images}
                      minImages={1}
                      maxImages={5}
                      onChange={(images) => updateProduct(index, "images", normalizeImages(images), setProducts)}
                    />
                    <details className="mt-3 border border-black/10 p-3 text-xs text-black/50">
                      <summary className="cursor-pointer font-black uppercase text-black/55">Ruta manual avanzada</summary>
                      <input value={product.images.join(", ")} onChange={(event) => updateProduct(index, "images", normalizeImages(event.target.value.split(",")), setProducts)} className="mt-3 h-11 w-full border border-black/10 px-3 text-sm text-black" />
                    </details>
                  </div>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50 xl:col-span-4">
                    Descripción
                    <textarea value={product.description} onChange={(event) => updateProduct(index, "description", event.target.value, setProducts)} className="min-h-24 border border-black/10 p-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Descuento
                    <input type="number" value={product.discount} onChange={(event) => updateProduct(index, "discount", Number(event.target.value), setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                    Badges
                    <input value={product.badges.join(", ")} onChange={(event) => updateProduct(index, "badges", event.target.value.split(",").map((item) => item.trim()).filter(Boolean) as Product["badges"], setProducts)} className="h-11 border border-black/10 px-3 text-sm text-black" />
                  </label>
                  <label className="flex items-center justify-between gap-4 border border-black/10 px-3 py-3 text-xs font-black uppercase text-black/60">
                    Destacado
                    <input type="checkbox" checked={product.featured} onChange={(event) => updateProduct(index, "featured", event.target.checked, setProducts)} className="h-5 w-5 accent-sky-400" />
                  </label>
                  <label className="flex items-center justify-between gap-4 border border-black/10 px-3 py-3 text-xs font-black uppercase text-black/60">
                    Ocultar producto
                    <input type="checkbox" checked={Boolean(product.hidden)} onChange={(event) => updateProduct(index, "hidden", event.target.checked, setProducts)} className="h-5 w-5 accent-sky-400" />
                  </label>
                  <button
                    onClick={() => setProducts((current) => current.filter((item) => item.id !== product.id))}
                    className="border border-black/10 px-3 py-3 text-xs font-black uppercase text-black/50 transition hover:border-red-500 hover:text-red-600"
                  >
                    Eliminar
                  </button>
                </div>
              )})}
            </div>
          </AdminBlock>

          <AdminBlock id="banners" title="Banners" action="Guardar banners" onSave={saveBanners}>
            <div className="grid gap-4">
              <button
                onClick={() => setBanners((current) => [createBanner(), ...current])}
                className="w-fit border border-black bg-black px-4 py-3 text-sm font-black uppercase text-white transition hover:border-vanta-blue hover:bg-vanta-blue hover:text-black"
              >
                Agregar banner
              </button>
              {banners.map((banner, index) => (
                <div key={banner.id} className="grid gap-3 border border-black/10 p-4 md:grid-cols-2">
                  <input value={banner.title} onChange={(event) => updateBanner(index, "title", event.target.value, setBanners)} className="h-11 border border-black/10 px-3" />
                  <input value={banner.cta} onChange={(event) => updateBanner(index, "cta", event.target.value, setBanners)} className="h-11 border border-black/10 px-3" />
                  <input value={banner.link || ""} placeholder="Link" onChange={(event) => updateBanner(index, "link", event.target.value, setBanners)} className="h-11 border border-black/10 px-3" />
                  <MediaManager
                    label="Imagen desktop"
                    images={banner.desktopImage ? [banner.desktopImage] : []}
                    maxImages={1}
                    onChange={(images) => updateBanner(index, "desktopImage", images[0] || "", setBanners)}
                  />
                  <MediaManager
                    label="Imagen mobile"
                    images={banner.mobileImage ? [banner.mobileImage] : []}
                    maxImages={1}
                    onChange={(images) => updateBanner(index, "mobileImage", images[0] || "", setBanners)}
                  />
                  <label className="flex items-center justify-between border border-black/10 px-3 text-xs font-black uppercase text-black/50">
                    Activo
                    <input type="checkbox" checked={banner.active} onChange={(event) => updateBanner(index, "active", event.target.checked, setBanners)} className="h-5 w-5 accent-sky-400" />
                  </label>
                  <textarea value={banner.subtitle} onChange={(event) => updateBanner(index, "subtitle", event.target.value, setBanners)} className="min-h-24 border border-black/10 p-3 md:col-span-2" />
                  <button onClick={() => setBanners((current) => current.filter((item) => item.id !== banner.id))} className="border border-black/10 px-3 py-3 text-xs font-black uppercase text-black/50 hover:border-red-500 hover:text-red-600 md:col-span-2">
                    Eliminar banner
                  </button>
                </div>
              ))}
            </div>
          </AdminBlock>

          <AdminBlock id="modo-mundial" title="Modo Mundial Argentina" action="Guardar modo" onSave={() => saveConfig(config)}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex items-center justify-between border border-black/10 p-4 font-black uppercase">
                Activacion manual
                <input type="checkbox" checked={config.manual} onChange={(event) => saveConfig({ ...config, manual: event.target.checked })} className="h-5 w-5 accent-sky-400" />
              </label>
              <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                Mensaje mundial
                <input value={config.headline} onChange={(event) => saveConfig({ ...config, headline: event.target.value })} className="h-12 border border-black/10 px-3 text-sm text-black" />
              </label>
              <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                Fecha inicio
                <input type="date" value={config.startDate} onChange={(event) => saveConfig({ ...config, startDate: event.target.value })} className="h-12 border border-black/10 px-3 text-sm text-black" />
              </label>
              <label className="grid gap-1 text-xs font-black uppercase text-black/50">
                Fecha final
                <input type="date" value={config.endDate} onChange={(event) => saveConfig({ ...config, endDate: event.target.value })} className="h-12 border border-black/10 px-3 text-sm text-black" />
              </label>
              <MediaManager
                label="Banner mundial desktop"
                images={config.desktopImage ? [config.desktopImage] : []}
                maxImages={1}
                onChange={(images) => saveConfig({ ...config, desktopImage: images[0] || "" })}
              />
              <MediaManager
                label="Banner mundial mobile"
                images={config.mobileImage ? [config.mobileImage] : []}
                maxImages={1}
                onChange={(images) => saveConfig({ ...config, mobileImage: images[0] || "" })}
              />
            </div>
          </AdminBlock>

          <AdminBlock id="torneos" title="Torneos" action="Guardar torneos" onSave={saveTournaments}>
            <div className="grid gap-4">
              <button
                onClick={() => setTournaments((current) => [createTournament(), ...current].slice(0, 5))}
                className="w-fit border border-black bg-black px-4 py-3 text-sm font-black uppercase text-white transition hover:border-vanta-blue hover:bg-vanta-blue hover:text-black"
              >
                Agregar torneo
              </button>
              {tournaments.map((tournament, index) => (
                <div key={tournament.id} className="grid gap-3 border border-black/10 p-4 lg:grid-cols-2">
                  <input value={tournament.name} onChange={(event) => updateTournament(index, "name", event.target.value, setTournaments)} className="h-11 border border-black/10 px-3" />
                  <input value={tournament.location} onChange={(event) => updateTournament(index, "location", event.target.value, setTournaments)} className="h-11 border border-black/10 px-3" />
                  <div className="lg:col-span-2">
                    <MediaManager
                      label="Imagen del torneo"
                      images={tournament.image ? [tournament.image] : []}
                      minImages={1}
                      maxImages={1}
                      onChange={(images) => updateTournament(index, "image", images[0] || "/images/tournament-night.png", setTournaments)}
                    />
                  </div>
                  <input type="number" value={tournament.year} onChange={(event) => updateTournament(index, "year", Number(event.target.value), setTournaments)} className="h-11 border border-black/10 px-3 lg:col-span-2" />
                  <textarea value={tournament.description} onChange={(event) => updateTournament(index, "description", event.target.value, setTournaments)} className="min-h-24 border border-black/10 p-3 lg:col-span-2" />
                  <button onClick={() => setTournaments((current) => current.filter((item) => item.id !== tournament.id))} className="border border-black/10 px-3 py-3 text-xs font-black uppercase text-black/50 hover:border-red-500 hover:text-red-600 lg:col-span-2">
                    Eliminar torneo
                  </button>
                </div>
              ))}
            </div>
          </AdminBlock>

          <AdminBlock id="google-sheets" title="Google Sheets Ready" action="Guardar estructura" onSave={saveSheetsConfig}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="flex items-center justify-between border border-black/10 p-4 font-black uppercase">
                Integración futura
                <input type="checkbox" checked={sheetsConfig.enabled} onChange={(event) => setSheetsConfig({ ...sheetsConfig, enabled: event.target.checked })} className="h-5 w-5 accent-sky-400" />
              </label>
              <TextInput label="Spreadsheet ID" value={sheetsConfig.spreadsheetId} onChange={(value) => setSheetsConfig({ ...sheetsConfig, spreadsheetId: value })} />
              <TextInput label="Hoja productos/stock" value={sheetsConfig.productsSheet} onChange={(value) => setSheetsConfig({ ...sheetsConfig, productsSheet: value })} />
              <TextInput label="Hoja pedidos" value={sheetsConfig.ordersSheet} onChange={(value) => setSheetsConfig({ ...sheetsConfig, ordersSheet: value })} />
              <div className="border border-black/10 p-4 md:col-span-2">
                <p className="text-xs font-black uppercase text-vanta-blue">Arquitectura preparada</p>
                <p className="mt-3 text-sm leading-6 text-black/58">
                  El stock queda desacoplado en un adaptador local listo para reemplazarse por Google Sheets sin cambiar el storefront.
                </p>
              </div>
            </div>
          </AdminBlock>

          <AdminBlock id="pedidos" title="Pedidos WhatsApp" action="Exportacion futura">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-black/10 text-xs uppercase text-black/45">
                    <th className="py-3">Pedido</th>
                    <th>Producto</th>
                    <th>Total</th>
                    <th>Estado</th>
                    <th>Canal</th>
                  </tr>
                </thead>
                <tbody>
                  {(orders.length ? orders : []).map((order) => (
                    <tr key={order.id} className="border-b border-black/5">
                      <td className="py-4 font-black">{order.id}</td>
                      <td>{order.items.map((item) => item.name).join(", ")}</td>
                      <td>{formatARS(order.total)}</td>
                      <td>{order.status}</td>
                      <td>{order.channel}</td>
                    </tr>
                  ))}
                  {!orders.length && (
                    <tr>
                      <td className="py-6 text-black/45" colSpan={5}>
                        Todavía no hay carritos enviados. Cuando un cliente envíe el carrito por WhatsApp, se guardará acá.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </AdminBlock>

          <AdminBlock id="estadisticas" title="Estadisticas" action="Trafico basico">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-black/10 p-4">
                <p className="text-xs font-black uppercase text-black/45">Mas visto</p>
                <p className="mt-2 font-black uppercase">{stats.topViewed?.name}</p>
              </div>
              <div className="border border-black/10 p-4">
                <p className="text-xs font-black uppercase text-black/45">Mas agregado</p>
                <p className="mt-2 font-black uppercase">{stats.topAdded?.name}</p>
              </div>
            </div>
          </AdminBlock>
        </section>
      </div>
    </main>
  );
}

function restore<T>(key: string, setter: (value: T) => void) {
  const stored = window.localStorage.getItem(key);
  if (!stored) return;
  try {
    setter(JSON.parse(stored) as T);
  } catch {
    window.localStorage.removeItem(key);
  }
}

function persist(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

function slug(value: string) {
  return value.toLowerCase().replace(" ", "-");
}

function Stat({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <div className="border border-black/10 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-xs font-black uppercase text-black/45">{title}</p>
        {icon}
      </div>
      <p className="display-text mt-5 text-4xl">{value.toLocaleString("es-AR")}</p>
    </div>
  );
}

function Panel({ title, value, detail }: { title: string; value: string; detail: string }) {
  return (
    <div className="border border-black/10 bg-white p-5">
      <p className="text-xs font-black uppercase text-black/45">{title}</p>
      <p className="mt-3 line-clamp-2 font-black uppercase">{value}</p>
      <p className="mt-2 text-sm text-black/50">{detail}</p>
    </div>
  );
}

function FieldGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-black/10 p-4">
      <h3 className="mb-4 font-black uppercase">{title}</h3>
      <div className="grid gap-3 md:grid-cols-2">{children}</div>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase text-black/50">
      {label}
      <input value={value} onChange={(event) => onChange(event.target.value)} className="h-11 border border-black/10 px-3 text-sm text-black" />
    </label>
  );
}

function TextArea({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-xs font-black uppercase text-black/50 md:col-span-2">
      {label}
      <textarea value={value} onChange={(event) => onChange(event.target.value)} className="min-h-24 border border-black/10 p-3 text-sm text-black" />
    </label>
  );
}

function MediaManager({
  label,
  images,
  onChange,
  minImages = 0,
  maxImages = 5
}: {
  label: string;
  images: string[];
  onChange: (images: string[]) => void;
  minImages?: number;
  maxImages?: number;
}) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const normalizedImages = images.filter(Boolean).slice(0, maxImages);
  const canUploadMore = normalizedImages.length < maxImages || maxImages === 1;

  async function handleFiles(fileList: FileList | File[]) {
    const files = Array.from(fileList);
    if (!files.length) return;

    setError("");
    setMessage("");
    setUploading(true);
    setProgress(8);

    try {
      const availableSlots = maxImages === 1 ? 1 : Math.max(0, maxImages - normalizedImages.length);
      const selectedFiles = files.slice(0, availableSlots);
      if (!selectedFiles.length) {
        setError(`Máximo ${maxImages} imágenes.`);
        return;
      }

      const optimizedImages: string[] = [];
      for (const [index, file] of selectedFiles.entries()) {
        const optimized = await optimizeImage(file, maxImages === 1 ? 2200 : 1800);
        optimizedImages.push(optimized.url);
        setProgress(Math.round(((index + 1) / selectedFiles.length) * 92));
      }

      const nextImages = maxImages === 1 ? optimizedImages.slice(0, 1) : [...normalizedImages, ...optimizedImages].slice(0, maxImages);
      onChange(nextImages);
      setMessage(`Imagen${optimizedImages.length > 1 ? "es" : ""} optimizada${optimizedImages.length > 1 ? "s" : ""} y cargada${optimizedImages.length > 1 ? "s" : ""}.`);
      setProgress(100);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "No se pudo subir la imagen.");
    } finally {
      setUploading(false);
    }
  }

  function removeImage(index: number) {
    const nextImages = normalizedImages.filter((_, imageIndex) => imageIndex !== index);
    if (nextImages.length < minImages) {
      setError(`Necesitás al menos ${minImages} imagen${minImages > 1 ? "es" : ""}.`);
      return;
    }
    setError("");
    onChange(nextImages);
  }

  async function replaceImage(index: number, fileList: FileList | null) {
    const [file] = Array.from(fileList || []);
    if (!file) return;

    setError("");
    setMessage("");
    setUploading(true);
    setProgress(20);

    try {
      const optimized = await optimizeImage(file, maxImages === 1 ? 2200 : 1800);
      const nextImages = [...normalizedImages];
      nextImages[index] = optimized.url;
      onChange(nextImages);
      setProgress(100);
      setMessage("Imagen reemplazada y optimizada.");
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "No se pudo reemplazar la imagen.");
    } finally {
      setUploading(false);
    }
  }

  function moveImage(index: number, direction: -1 | 1) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= normalizedImages.length) return;
    const nextImages = [...normalizedImages];
    const [selected] = nextImages.splice(index, 1);
    nextImages.splice(nextIndex, 0, selected);
    onChange(nextImages);
  }

  function makePrimary(index: number) {
    if (index === 0) return;
    const nextImages = [...normalizedImages];
    const [selected] = nextImages.splice(index, 1);
    onChange([selected, ...nextImages]);
  }

  function onInputChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.files) void handleFiles(event.target.files);
    event.target.value = "";
  }

  function onDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    if (event.dataTransfer.files) void handleFiles(event.dataTransfer.files);
  }

  return (
    <div className="grid gap-3">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-black uppercase text-black/55">{label}</p>
          <p className="mt-1 text-xs text-black/42">
            PNG, JPG o WEBP. Optimización automática a WebP. {mediaStorageAdapter.description}
          </p>
        </div>
        <span className="text-xs font-black uppercase text-black/38">{normalizedImages.length}/{maxImages}</span>
      </div>

      <label
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`group grid min-h-36 cursor-pointer place-items-center border border-dashed p-4 text-center transition ${
          dragging ? "border-vanta-blue bg-vanta-blue/10" : "border-black/15 bg-black/[0.015] hover:border-vanta-blue hover:bg-vanta-blue/5"
        } ${!canUploadMore ? "pointer-events-none opacity-55" : ""}`}
      >
        <input type="file" accept={acceptedImageTypes.join(",")} multiple={maxImages > 1} className="hidden" onChange={onInputChange} />
        <span className="grid justify-items-center gap-3">
          {uploading ? <Loader2 className="animate-spin text-vanta-blue" size={24} /> : <Upload className="text-vanta-blue" size={24} />}
          <span className="text-sm font-black uppercase text-black">Subir o arrastrar imagen</span>
          <span className="max-w-md text-xs leading-5 text-black/50">
            {maxImages === 1 ? "La nueva imagen reemplaza la anterior." : "La primera imagen será la principal del producto."}
          </span>
        </span>
      </label>

      {uploading && (
        <div className="h-1.5 overflow-hidden bg-black/10">
          <div className="h-full bg-vanta-blue transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      )}

      {message && (
        <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-emerald-600">
          <CheckCircle2 size={14} /> {message}
        </p>
      )}
      {error && <p className="text-xs font-black uppercase text-red-600">{error}</p>}

      {normalizedImages.length > 0 && (
        <div className="grid gap-3">
          <div className="overflow-hidden border border-black/10 bg-black/[0.02]">
            <img src={normalizedImages[0]} alt="" className="aspect-[16/9] w-full object-cover" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
            {normalizedImages.map((image, index) => (
              <div key={`${image}-${index}`} className="border border-black/10 bg-white p-2">
                <button type="button" onClick={() => makePrimary(index)} className="block w-full overflow-hidden bg-black/[0.03]">
                  <img src={image} alt="" className="aspect-square w-full object-cover transition duration-300 hover:scale-105" />
                </button>
                <div className="mt-2 flex items-center justify-between gap-1">
                  <span className={`px-2 py-1 text-[10px] font-black uppercase ${index === 0 ? "bg-black text-white" : "bg-black/[0.04] text-black/45"}`}>
                    {index === 0 ? "Principal" : `#${index + 1}`}
                  </span>
                  <div className="flex gap-1">
                    <IconButton label="Subir" disabled={index === 0} onClick={() => moveImage(index, -1)}>
                      <ArrowUp size={13} />
                    </IconButton>
                    <IconButton label="Bajar" disabled={index === normalizedImages.length - 1} onClick={() => moveImage(index, 1)}>
                      <ArrowDown size={13} />
                    </IconButton>
                    <IconButton label="Eliminar" onClick={() => removeImage(index)}>
                      <Trash2 size={13} />
                    </IconButton>
                  </div>
                </div>
                <label className="mt-2 flex h-9 cursor-pointer items-center justify-center border border-black/10 text-[10px] font-black uppercase text-black/50 transition hover:border-vanta-blue hover:text-black">
                  Reemplazar
                  <input type="file" accept={acceptedImageTypes.join(",")} className="hidden" onChange={(event) => void replaceImage(index, event.target.files)} />
                </label>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function IconButton({ label, disabled, onClick, children }: { label: string; disabled?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-8 w-8 place-items-center border border-black/10 text-black/55 transition hover:border-vanta-blue hover:text-black disabled:pointer-events-none disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function StaticPageEditor({
  page,
  onChange
}: {
  page: StaticPageContent;
  onChange: (page: StaticPageContent) => void;
}) {
  return (
    <div className="grid gap-3 border border-black/10 p-4 md:col-span-2">
      <TextInput label="Eyebrow" value={page.eyebrow} onChange={(value) => onChange({ ...page, eyebrow: value })} />
      <TextInput label="Título" value={page.title} onChange={(value) => onChange({ ...page, title: value })} />
      <TextArea label="Descripción" value={page.description} onChange={(value) => onChange({ ...page, description: value })} />
      {page.note && (
        <TextArea
          label={`Nota: ${page.note.title}`}
          value={page.note.text}
          onChange={(value) => onChange({ ...page, note: { ...page.note!, text: value } })}
        />
      )}
      {page.faq && (
        <div className="grid gap-3 md:col-span-2">
          <p className="text-xs font-black uppercase text-vanta-blue">FAQ</p>
          {page.faq.map((item, index) => (
            <div key={`${item.question}-${index}`} className="grid gap-2 border border-black/10 p-3 md:grid-cols-2">
              <TextInput label="Pregunta" value={item.question} onChange={(value) => updateStaticFaq(page, onChange, index, "question", value)} />
              <TextInput label="Respuesta" value={item.answer} onChange={(value) => updateStaticFaq(page, onChange, index, "answer", value)} />
            </div>
          ))}
        </div>
      )}
      {page.sections && (
        <div className="grid gap-3 md:col-span-2">
          <p className="text-xs font-black uppercase text-vanta-blue">Secciones</p>
          {page.sections.map((section, index) => (
            <TextArea
              key={`${section.title}-${index}`}
              label={section.title}
              value={section.items.join("\n")}
              onChange={(value) =>
                onChange({
                  ...page,
                  sections: page.sections!.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, items: value.split("\n").filter(Boolean) } : item
                  )
                })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

function AdminBlock({
  id,
  title,
  action,
  onSave,
  children
}: {
  id: string;
  title: string;
  action: string;
  onSave?: () => void;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border border-black/10 bg-white">
      <div className="flex flex-col justify-between gap-3 border-b border-black/10 p-5 sm:flex-row sm:items-center">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-black uppercase text-vanta-blue">
            <CalendarDays size={15} /> Admin
          </p>
          <h2 className="display-text mt-2 text-3xl">{title}</h2>
        </div>
        {onSave ? (
          <button onClick={onSave} className="inline-flex items-center justify-center gap-2 bg-black px-4 py-3 font-black uppercase text-white hover:bg-vanta-blue hover:text-black">
            <Save size={17} /> {action}
          </button>
        ) : (
          <span className="border border-black/10 px-4 py-3 text-xs font-black uppercase text-black/50">{action}</span>
        )}
      </div>
      <div className="p-5">{children}</div>
    </section>
  );
}

function createProduct(): Product {
  return {
    id: `producto-${Date.now()}`,
    name: "Nuevo botín VANTA",
    brand: "VANTA",
    category: "Futbol 11",
    price: 0,
    compareAtPrice: 0,
    discount: 0,
    stock: 0,
    sizes: ["40", "41", "42"],
    images: ["/images/boot-speed.png"],
    description: "Descripción del producto.",
    badges: ["Nuevo"],
    featured: false,
    views: 0,
    added: 0,
    hidden: false
  };
}

function createBanner(): Banner {
  return {
    id: `banner-${Date.now()}`,
    title: "Nuevo banner",
    subtitle: "Texto del banner.",
    cta: "Ver más",
    active: true,
    desktopImage: "",
    mobileImage: "",
    link: "/#productos"
  };
}

function createTournament(): Tournament {
  return {
    id: `torneo-${Date.now()}`,
    name: "Nuevo torneo",
    image: "/images/tournament-night.png",
    description: "Descripción del torneo.",
    location: "Buenos Aires",
    year: new Date().getFullYear()
  };
}

function updateStaticFaq(
  page: StaticPageContent,
  onChange: (page: StaticPageContent) => void,
  index: number,
  field: "question" | "answer",
  value: string
) {
  onChange({
    ...page,
    faq: page.faq?.map((item, itemIndex) => (itemIndex === index ? { ...item, [field]: value } : item))
  });
}

function updateProduct<K extends keyof Product>(
  index: number,
  key: K,
  value: Product[K],
  setter: React.Dispatch<React.SetStateAction<Product[]>>
) {
  setter((current) => current.map((product, itemIndex) => (itemIndex === index ? { ...product, [key]: value } : product)));
}

function updateBanner<K extends keyof Banner>(
  index: number,
  key: K,
  value: Banner[K],
  setter: React.Dispatch<React.SetStateAction<Banner[]>>
) {
  setter((current) => current.map((banner, itemIndex) => (itemIndex === index ? { ...banner, [key]: value } : banner)));
}

function updateTournament<K extends keyof Tournament>(
  index: number,
  key: K,
  value: Tournament[K],
  setter: React.Dispatch<React.SetStateAction<Tournament[]>>
) {
  setter((current) => current.map((tournament, itemIndex) => (itemIndex === index ? { ...tournament, [key]: value } : tournament)));
}

function updateContentArray(
  content: SiteContent,
  setter: React.Dispatch<React.SetStateAction<SiteContent>>,
  arrayKey: "benefits" | "collectionCards",
  index: number,
  field: "title" | "text",
  value: string
) {
  setter({
    ...content,
    [arrayKey]: content[arrayKey].map((item, itemIndex) =>
      itemIndex === index ? { ...item, [field]: value } : item
    )
  });
}
