export type OptimizedImage = {
  url: string;
  name: string;
  size: number;
  type: string;
  width: number;
  height: number;
};

export const acceptedImageTypes = ["image/png", "image/jpeg", "image/webp"];
export const maxImageUploadSize = 8 * 1024 * 1024;

export function sanitizeFileName(name: string) {
  const [rawBase] = name.split(".");
  return rawBase
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56) || `vanta-${Date.now()}`;
}

export function validateImageFile(file: File) {
  if (!acceptedImageTypes.includes(file.type)) {
    return "Formato no permitido. Usá PNG, JPG o WEBP.";
  }

  if (file.size > maxImageUploadSize) {
    return "La imagen supera el máximo de 8MB.";
  }

  return "";
}

export async function optimizeImage(file: File, maxWidth = 1800, quality = 0.82): Promise<OptimizedImage> {
  const validationError = validateImageFile(file);
  if (validationError) throw new Error(validationError);

  const source = await readFileAsDataUrl(file);
  const image = await loadImage(source);
  const scale = Math.min(1, maxWidth / image.width);
  const width = Math.max(1, Math.round(image.width * scale));
  const height = Math.max(1, Math.round(image.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("No se pudo procesar la imagen.");

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = "high";
  context.drawImage(image, 0, 0, width, height);

  const url = canvas.toDataURL("image/webp", quality);

  return {
    url,
    name: `${sanitizeFileName(file.name)}.webp`,
    size: Math.round((url.length * 3) / 4),
    type: "image/webp",
    width,
    height
  };
}

function readFileAsDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("No se pudo leer la imagen."));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("No se pudo cargar la imagen."));
    image.src = src;
  });
}

export const mediaStorageAdapter = {
  provider: "local-data-url",
  description: "Temporal local CMS storage. Ready to swap for Supabase Storage upload URLs."
};
