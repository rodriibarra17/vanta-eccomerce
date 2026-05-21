import type { Banner, Product, Tournament, WorldModeConfig } from "@/lib/types";

const bootShotA = "/images/boot-speed.png";
const bootShotB = "/images/boot-control.png";
const bootShotC = "/images/boot-elite.png";
const bootShotD = "/images/boot-futsal.png";
const bootShotE = "/images/boot-attack.png";
const actionShot = "/images/hero-product.png";
const turfShot = "/images/tournament-night.png";

export const products: Product[] = [
  {
    id: "nike-mercurial-vapor-vanta-blue",
    name: "Mercurial Vapor VANTA Blue FG",
    brand: "Nike",
    category: "Futbol 11",
    price: 149999,
    compareAtPrice: 189999,
    discount: 21,
    stock: 8,
    sizes: ["39", "40", "41", "42", "43", "44"],
    images: [bootShotA, bootShotE, actionShot],
    description:
      "Botín liviano de velocidad para pasto natural, ajuste firme y placa reactiva para cambios de ritmo.",
    badges: ["Destacado", "Oferta"],
    featured: true,
    views: 1342,
    added: 219
  },
  {
    id: "adidas-predator-league-tf",
    name: "Predator League Black TF",
    brand: "Adidas",
    category: "Futbol 5",
    price: 119999,
    compareAtPrice: 139999,
    discount: 14,
    stock: 12,
    sizes: ["38", "39", "40", "41", "42", "43"],
    images: [bootShotB, bootShotC, turfShot],
    description:
      "Control agresivo para sintético. Suela turf de alto agarre y upper resistente para uso intenso.",
    badges: ["Nuevo"],
    featured: true,
    views: 1120,
    added: 184
  },
  {
    id: "puma-future-play-futsal",
    name: "Future Play Sala IC",
    brand: "Puma",
    category: "Futsal",
    price: 99999,
    compareAtPrice: 124999,
    discount: 20,
    stock: 6,
    sizes: ["39", "40", "41", "42"],
    images: [bootShotD, bootShotA, actionShot],
    description:
      "Futsal con tracción indoor, horma cómoda y toque acolchado para jugar todos los días.",
    badges: ["Oferta"],
    featured: false,
    views: 846,
    added: 143
  },
  {
    id: "new-balance-furon-v7-pro",
    name: "Furon V7 Pro FG",
    brand: "New Balance",
    category: "Futbol 11",
    price: 159999,
    compareAtPrice: 184999,
    discount: 14,
    stock: 7,
    sizes: ["39", "40", "41", "42", "43"],
    images: [bootShotE, bootShotA, actionShot],
    description:
      "Botín de ataque con calce firme y respuesta explosiva para definidores y extremos.",
    badges: ["Nuevo", "Destacado"],
    featured: true,
    views: 774,
    added: 121
  },
  {
    id: "umbro-velocita-club-tf",
    name: "Velocita Club TF",
    brand: "Umbro",
    category: "Futbol 5",
    price: 74999,
    compareAtPrice: 89999,
    discount: 17,
    stock: 15,
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    images: [bootShotB, bootShotD, turfShot],
    description:
      "Opción accesible para canchas de barrio, con buen agarre y materiales pensados para durar.",
    badges: ["Oferta"],
    featured: false,
    views: 1305,
    added: 248
  }
];

export const tournaments: Tournament[] = [
  {
    id: "liga-sur",
    name: "Liga Sur Amateur",
    image: actionShot,
    description: "Presencia de marca en equipos y jugadores de torneos barriales competitivos.",
    location: "Avellaneda, Buenos Aires",
    year: 2026
  },
  {
    id: "copa-potrero",
    name: "Copa Potrero VANTA",
    image: turfShot,
    description: "Activaciones indirectas con premios, botines destacados y contenido social.",
    location: "CABA y GBA",
    year: 2026
  },
  {
    id: "futsal-night",
    name: "Futsal Night Series",
    image: bootShotB,
    description: "Formato nocturno para jugadores +18 con estética urbana y premios semanales.",
    location: "Villa Urquiza",
    year: 2026
  }
];

export const banners: Banner[] = [
  {
    id: "drop-blue",
    title: "Drop celeste activo",
    subtitle: "Botines seleccionados para jugar rápido, pagar simple y comprar por WhatsApp.",
    cta: "Ver drop",
    active: true
  }
];

export const worldMode: WorldModeConfig = {
  manual: false,
  startDate: "2026-06-01",
  endDate: "2026-07-20",
  headline: "Modo Argentina activo"
};

export const brands = ["Nike", "Adidas", "Puma", "Umbro", "New Balance"];

export const brandLogos: Record<string, string> = {
  Nike: "/images/nike.png",
  Adidas: "/images/adidas.png",
  Puma: "/images/puma.png",
  Umbro: "/images/umbro.png",
  "New Balance": "/images/newbalance.png"
};
