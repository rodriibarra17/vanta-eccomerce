"use client";

import Image from "next/image";
import type { SiteContent } from "@/lib/types";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5491130676740";

export function FloatingWhatsApp({ content }: { content: SiteContent["whatsapp"] }) {
  const href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(content.directMessage)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir WhatsApp VANTA"
      className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 top-auto z-40 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_28px_rgba(37,211,102,0.24)] transition hover:-translate-y-1 hover:brightness-110 active:scale-95 sm:bottom-6 sm:right-6 lg:w-auto lg:justify-start lg:gap-2 lg:px-3"
    >
      <span className="relative grid h-7 w-7 shrink-0 place-items-center">
        <Image src="/images/whatsapp.png" alt="" fill className="object-contain brightness-0 invert" />
      </span>
      <span className="hidden pr-1 text-xs font-black uppercase tracking-[0.08em] text-white lg:inline">CONTACTANOS</span>
    </a>
  );
}
