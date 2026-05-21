"use client";

import { CheckCircle2, ChevronDown, LockKeyhole, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { CartDrawer } from "@/components/cart-drawer";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { Logo } from "@/components/logo";
import { SiteHeader } from "@/components/site-header";
import { SmartBackLink } from "@/components/smart-back-link";
import { restoreFromStorage, storageKeys } from "@/lib/admin-store";
import { defaultContent } from "@/lib/site-content";
import type { StaticPageContent } from "@/lib/static-pages";

type StaticPageStore = Record<"info" | "legal", Record<string, StaticPageContent>>;

export function StaticContentPage({
  page: initialPage,
  pageKind,
  pageSlug
}: {
  page: StaticPageContent;
  pageKind: "info" | "legal";
  pageSlug: string;
}) {
  const [page, setPage] = useState(initialPage);

  useEffect(() => {
    const stored = restoreFromStorage<StaticPageStore | null>(storageKeys.staticPages, null);
    const nextPage = stored?.[pageKind]?.[pageSlug];
    if (nextPage) {
      setPage(nextPage);
    }
  }, [initialPage, pageKind, pageSlug]);

  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-black text-white antialiased">
      <SiteHeader content={defaultContent.nav} />

      <section className="relative isolate overflow-hidden px-4 pb-20 pt-36 sm:px-7 sm:pb-28 sm:pt-44 lg:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_78%_12%,rgba(85,199,255,0.16),transparent_28%),linear-gradient(132deg,#000_0%,#0d0f11_55%,#052d43_100%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-64 bg-[radial-gradient(circle_at_18%_45%,rgba(255,255,255,0.08),transparent_34%)]" />

        <div className="mx-auto w-full max-w-6xl">
          <SmartBackLink />

          <div className="mt-12 max-w-4xl">
            <p className="text-xs font-black uppercase tracking-[0.24em] text-vanta-blue">{page.eyebrow}</p>
            <h1 className="display-text mt-5 break-words text-5xl leading-none sm:text-7xl lg:text-8xl">{page.title}</h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-white/62 sm:text-lg">{page.description}</p>
          </div>

          {page.steps && (
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.steps.map((step, index) => (
                <article key={step.title} className="border border-white/10 bg-white/[0.035] p-5 transition duration-300 hover:-translate-y-1 hover:border-vanta-blue/55">
                  <span className="display-text text-4xl text-vanta-blue">{String(index + 1).padStart(2, "0")}</span>
                  <h2 className="mt-6 text-sm font-black uppercase tracking-[0.08em]">{step.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-white/56">{step.text}</p>
                </article>
              ))}
            </div>
          )}

          {page.table && (
            <div className="mt-14 overflow-hidden border border-white/10 bg-white/[0.035]">
              <div className="border-b border-white/10 p-5 sm:p-7">
                <h2 className="display-text text-3xl sm:text-4xl">{page.table.title}</h2>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-white/56">{page.table.description}</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-sm">
                  <thead className="bg-white/[0.04] text-xs uppercase tracking-[0.16em] text-vanta-blue">
                    <tr>
                      {page.table.headers.map((header) => (
                        <th key={header} className="px-5 py-4 font-black">{header}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {page.table.rows.map((row) => (
                      <tr key={row.join("-")} className="border-t border-white/8">
                        {row.map((cell, cellIndex) => (
                          <td key={`${cell}-${cellIndex}`} className="px-5 py-4 font-bold text-white/74">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {page.faq && (
            <div className="mt-14 grid gap-3">
              {page.faq.map((item) => (
                <details key={item.question} className="group border border-white/10 bg-white/[0.035] p-5 open:border-vanta-blue/45">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-black uppercase tracking-[0.08em]">
                    {item.question}
                    <ChevronDown className="shrink-0 text-vanta-blue transition duration-300 group-open:rotate-180" size={20} />
                  </summary>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-white/58">{item.answer}</p>
                </details>
              ))}
            </div>
          )}

          {page.sections && (
            <div className="mt-14 grid gap-5 lg:grid-cols-3">
              {page.sections.map((section) => (
                <article key={section.title} className="border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                  <h2 className="text-sm font-black uppercase tracking-[0.12em] text-vanta-blue">{section.title}</h2>
                  <div className="mt-5 grid gap-4">
                    {section.items.map((item) => (
                      <p key={item} className="flex gap-3 text-sm leading-7 text-white/58">
                        <CheckCircle2 size={17} className="mt-1 shrink-0 text-vanta-blue" />
                        <span>{item}</span>
                      </p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {page.note && (
            <div className="mt-12 border-l border-vanta-blue bg-white/[0.035] p-6">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-vanta-blue">{page.note.title}</p>
              <p className="mt-4 max-w-3xl text-sm leading-7 text-white/62">{page.note.text}</p>
            </div>
          )}
        </div>
      </section>

      <footer className="border-t border-black/10 bg-[linear-gradient(120deg,#fff_0%,#f7f9fa_62%,#edf4f7_100%)] px-4 py-10 text-black sm:px-7 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative inline-flex w-fit">
            <Logo compact />
          </div>
          <div className="flex flex-col gap-3 text-xs font-black uppercase tracking-[0.12em] text-black/58 sm:flex-row sm:items-center sm:gap-6">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-vanta-blue" /> Compra 100% segura</span>
            <span className="inline-flex items-center gap-2"><LockKeyhole size={16} className="text-vanta-blue" /> Tus datos protegidos</span>
          </div>
        </div>
      </footer>

      <CartDrawer content={defaultContent.whatsapp} />
      <FloatingWhatsApp content={defaultContent.whatsapp} />
    </main>
  );
}
