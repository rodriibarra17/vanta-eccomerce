import type { SiteContent } from "@/lib/types";

export const defaultContent: SiteContent = {
  nav: {
    products: "Botines",
    offers: "Ofertas",
    tournaments: "Torneos",
    brands: "Marcas"
  },
  hero: {
    eyebrow: "Botines para jugar de verdad",
    title: "DOMINÁ LA CANCHA.",
    subtitle: "Botines listos para jugar. Sin vueltas.",
    primaryCta: "VER BOTINES",
    secondaryCta: "COMPRAR POR WHATSAPP",
    imageAlt: "Botines VANTA destacados",
    packEyebrow: "Pack preview",
    packTitle: "VANTA BOX",
    marqueeSuffix: "Botines reales / Compra simple"
  },
  collectionCards: [
    { title: "Futbol 11", text: "Para cancha grande. Listos para competir." },
    { title: "Futbol 5", text: "Para sintético. Para jugar fuerte." },
    { title: "Futsal", text: "Para piso. Control y reacción." }
  ],
  catalog: {
    eyebrow: "Elegí tu par",
    title: "BOTINES LISTOS",
    allFilter: "Todos"
  },
  productSections: {
    featured: "LOS MAS BUSCADOS",
    latest: "RECIEN LLEGADOS",
    offers: "OFERTAS ACTIVAS",
    related: "TAMBIEN TE PUEDE INTERESAR",
    viewAll: "VER TODOS"
  },
  productLabels: {
    stock: "Stock",
    lowStock: "Quedan pocas unidades",
    added: "agregados",
    addToCart: "AGREGAR AL CARRITO",
    bestSeller: "MAS VENDIDO"
  },
  brands: {
    eyebrow: "Marcas",
    title: "LAS MARCAS QUE DOMINAN EL JUEGO",
    text: "Elegí entre las mejores marcas del mundo."
  },
  benefits: [
    { title: "ENVÍOS", text: "Enviamos a todo el país. Coordinamos todo por WhatsApp." },
    { title: "PAGOS", text: "Podés pagar con Mercado Pago, transferencia o efectivo." },
    { title: "GARANTÍA", text: "Todos los productos son revisados antes de enviarse." },
    { title: "RESPONDEMOS RÁPIDO", text: "Te asesoramos antes de comprar." }
  ],
  tournaments: {
    eyebrow: "Torneos",
    title: "EN LA CANCHA DE VERDAD",
    text: "Estamos presentes en torneos reales, con jugadores reales."
  },
  conversion: {
    eyebrow: "COMPRA SIN VUELTAS",
    title: "ELEGÍ. AGREGÁS. WHATSAPP.",
    mercadoPago: "Mercado Pago",
    transfer: "Transferencia",
    cash: "Efectivo"
  },
  footer: {
    description: "Botines para los que juegan de verdad.\n\nNacimos para hacer simple comprar botines. Elegís, hablás y jugás.",
    contact: "WhatsApp +54 9 11 3067 6740",
    instagram: "@vanta.fc",
    tiktok: "",
    instagramIcon: "/images/instagram.png",
    whatsappIcon: "/images/whatsapp.png",
    tiktokIcon: "/images/tiktok.png",
    promoImage: ""
  },
  whatsapp: {
    directMessage: "Hola VANTA, quiero info sobre estos botines.",
    cartIntro: "Hola VANTA, quiero comprar:",
    checkoutButton: "COMPRAR AHORA",
    emptyTitle: "Todavía no agregaste nada.",
    emptyText: "Elegí un par y lo cerramos por WhatsApp.",
    totalLabel: "Total"
  },
  admin: {
    loginIntro: "Acceso privado para gestionar catálogo, banners, torneos, pedidos y modo mundial.",
    loginHelp: "Demo local: vanta / vanta2026. En producción usar Supabase Auth."
  }
};

export function mergeContent(content: Partial<SiteContent> | SiteContent): SiteContent {
  return {
    ...defaultContent,
    ...content,
    nav: { ...defaultContent.nav, ...content.nav },
    hero: { ...defaultContent.hero, ...content.hero },
    catalog: { ...defaultContent.catalog, ...content.catalog },
    productSections: { ...defaultContent.productSections, ...content.productSections },
    productLabels: { ...defaultContent.productLabels, ...content.productLabels },
    brands: { ...defaultContent.brands, ...content.brands },
    tournaments: { ...defaultContent.tournaments, ...content.tournaments },
    conversion: { ...defaultContent.conversion, ...content.conversion },
    footer: { ...defaultContent.footer, ...content.footer },
    whatsapp: { ...defaultContent.whatsapp, ...content.whatsapp },
    admin: { ...defaultContent.admin, ...content.admin },
    collectionCards: content.collectionCards?.length ? content.collectionCards : defaultContent.collectionCards,
    benefits: content.benefits?.length ? content.benefits : defaultContent.benefits
  };
}
