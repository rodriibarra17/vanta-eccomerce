import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "VANTA Core System",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false
    }
  }
};

export default function VantaCoreSystemLayout({ children }: { children: React.ReactNode }) {
  return children;
}
