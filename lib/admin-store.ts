export const storageKeys = {
  products: "vanta-admin-products",
  banners: "vanta-admin-banners",
  tournaments: "vanta-admin-tournaments",
  content: "vanta-admin-content-v2",
  staticPages: "vanta-admin-static-pages",
  orders: "vanta-admin-orders",
  sheetsConfig: "vanta-admin-sheets-config",
  session: "vanta-admin-session",
  worldMode: "vanta-world-mode"
};

export function restoreFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  const stored = window.localStorage.getItem(key);
  if (!stored) return fallback;
  try {
    return JSON.parse(stored) as T;
  } catch {
    window.localStorage.removeItem(key);
    return fallback;
  }
}

export function persistToStorage(key: string, value: unknown) {
  window.localStorage.setItem(key, JSON.stringify(value));
}

export function normalizeImages(images: string[]) {
  const cleaned = images.map((image) => image.trim()).filter(Boolean);
  return cleaned.length ? cleaned.slice(0, 5) : ["/images/boot-speed.png"];
}
