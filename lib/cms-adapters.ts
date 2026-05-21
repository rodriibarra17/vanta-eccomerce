import type { Product } from "@/lib/types";

export type StockSource = "local" | "google-sheets";

export type GoogleSheetsConfig = {
  enabled: boolean;
  spreadsheetId: string;
  productsSheet: string;
  ordersSheet: string;
  lastSync?: string;
};

export type StockAdapter = {
  source: StockSource;
  readProducts: () => Promise<Product[]>;
  writeProducts: (products: Product[]) => Promise<void>;
};

export const defaultGoogleSheetsConfig: GoogleSheetsConfig = {
  enabled: false,
  spreadsheetId: "",
  productsSheet: "Productos",
  ordersSheet: "Pedidos"
};

export function createLocalStockAdapter(read: () => Product[], write: (products: Product[]) => void): StockAdapter {
  return {
    source: "local",
    readProducts: async () => read(),
    writeProducts: async (products) => write(products)
  };
}
