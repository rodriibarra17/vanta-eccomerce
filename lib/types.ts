export type ProductCategory = "Futbol 11" | "Futbol 5" | "Futsal";

export type ProductBadge = "Destacado" | "Nuevo" | "Oferta" | "Mundial";

export type Product = {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  price: number;
  compareAtPrice?: number;
  discount: number;
  stock: number;
  sizes: string[];
  images: string[];
  description: string;
  badges: ProductBadge[];
  featured: boolean;
  views: number;
  added: number;
  hidden?: boolean;
};

export type Tournament = {
  id: string;
  name: string;
  image: string;
  description: string;
  location: string;
  year: number;
};

export type Banner = {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  active: boolean;
  desktopImage?: string;
  mobileImage?: string;
  link?: string;
};

export type WorldModeConfig = {
  manual: boolean;
  startDate: string;
  endDate: string;
  headline: string;
  desktopImage?: string;
  mobileImage?: string;
};

export type CartItem = {
  productId: string;
  name: string;
  brand: string;
  size: string;
  quantity: number;
  price: number;
  image: string;
};

export type WhatsAppOrder = {
  id: string;
  createdAt: string;
  customer: string;
  items: CartItem[];
  total: number;
  channel: "WhatsApp";
  status: "Enviado" | "Pendiente";
};

export type SiteContent = {
  nav: {
    products: string;
    offers: string;
    tournaments: string;
    brands: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    packEyebrow: string;
    packTitle: string;
    marqueeSuffix: string;
  };
  collectionCards: Array<{
    title: string;
    text: string;
  }>;
  catalog: {
    eyebrow: string;
    title: string;
    allFilter: string;
  };
  productSections: {
    featured: string;
    latest: string;
    offers: string;
    related: string;
    viewAll: string;
  };
  productLabels: {
    stock: string;
    lowStock: string;
    added: string;
    addToCart: string;
    bestSeller: string;
  };
  brands: {
    eyebrow: string;
    title: string;
    text: string;
  };
  benefits: Array<{
    title: string;
    text: string;
  }>;
  tournaments: {
    eyebrow: string;
    title: string;
    text: string;
  };
  conversion: {
    eyebrow: string;
    title: string;
    mercadoPago: string;
    transfer: string;
    cash: string;
  };
  footer: {
    description: string;
    contact: string;
    instagram: string;
    tiktok: string;
    instagramIcon?: string;
    whatsappIcon?: string;
    tiktokIcon?: string;
    promoImage?: string;
  };
  whatsapp: {
    directMessage: string;
    cartIntro: string;
    checkoutButton: string;
    emptyTitle: string;
    emptyText: string;
    totalLabel: string;
  };
  admin: {
    loginIntro: string;
    loginHelp: string;
  };
};
