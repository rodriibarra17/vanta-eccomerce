"use client";

import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/components/cart-provider";
import { Logo } from "@/components/logo";
import { useWorldMode } from "@/components/world-mode-provider";
import type { SiteContent } from "@/lib/types";

export function SiteHeader({ content }: { content: SiteContent["nav"] }) {
  const { openCart, itemCount } = useCart();
  const { active } = useWorldMode();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navItems = [
    { href: "/#productos", label: content.products },
    { href: "/#ofertas", label: content.offers },
    { href: "/#torneos", label: content.tournaments },
    { href: "/#marcas", label: content.brands }
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b text-black backdrop-blur-2xl transition-all duration-500 ${scrolled ? "border-black/10 bg-[linear-gradient(105deg,rgba(255,255,255,0.98),rgba(245,247,248,0.96)_58%,rgba(232,238,241,0.94))] shadow-[0_16px_42px_rgba(0,0,0,0.08)]" : "border-black/8 bg-[linear-gradient(105deg,rgba(255,255,255,0.94),rgba(247,249,250,0.9)_62%,rgba(235,242,245,0.86))] shadow-[0_10px_28px_rgba(0,0,0,0.04)]"}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-7 lg:px-10 ${scrolled ? "h-20 sm:h-24 lg:h-[6.5rem]" : "h-[5.5rem] sm:h-28 lg:h-32"}`}>
        <a
          href="/"
          aria-label="VANTA home"
          className="relative flex items-center"
        >
          <Logo dark />
        </a>

        <nav className="hidden items-center gap-10 text-[0.78rem] font-black uppercase text-black/58 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="relative py-3 transition duration-300 hover:text-black after:absolute after:bottom-1 after:left-0 after:h-px after:w-0 after:bg-vanta-blue after:transition-all after:duration-300 hover:after:w-full">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {active && (
            <span className="hidden rounded-full border border-vanta-blue/35 bg-vanta-blue/10 px-4 py-2 text-xs font-black uppercase text-vanta-blue sm:inline-flex">
              Modo Argentina
            </span>
          )}
          <a
            href="/#productos"
            aria-label="Buscar"
            className="focus-ring hidden h-12 w-12 place-items-center border border-black/10 bg-black/[0.025] text-black transition duration-300 hover:-translate-y-0.5 hover:border-vanta-blue hover:bg-vanta-blue hover:text-black sm:grid"
          >
            <Search size={18} />
          </a>
          <button
            aria-label="Abrir carrito"
            onClick={openCart}
            className="focus-ring relative grid h-11 w-11 place-items-center border border-vanta-blue/70 bg-vanta-blue/[0.08] text-vanta-blue transition duration-300 active:scale-95 hover:-translate-y-0.5 hover:bg-vanta-blue hover:text-black sm:h-12 sm:w-12"
          >
            <ShoppingBag size={19} />
            {itemCount > 0 && (
              <span className="absolute -right-2 -top-2 grid h-6 min-w-6 place-items-center rounded-full bg-black px-1 text-xs font-black text-white">
                {itemCount}
              </span>
            )}
          </button>
          <button
            aria-label="Abrir menu"
            onClick={() => setMenuOpen((value) => !value)}
            className="focus-ring grid h-11 w-11 place-items-center border border-black/10 bg-black/[0.025] text-black transition duration-300 active:scale-95 hover:border-vanta-blue sm:h-12 sm:w-12 lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-black/10 bg-white px-4 py-5 shadow-[0_18px_34px_rgba(0,0,0,0.08)] lg:hidden">
          <nav className="grid gap-3 text-sm font-black uppercase text-black">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="border border-black/10 px-4 py-4 transition duration-300 hover:border-vanta-blue hover:text-vanta-blue"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
