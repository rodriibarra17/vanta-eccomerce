"use client";

import { ArrowLeft } from "lucide-react";

export function SmartBackLink() {
  function handleBack() {
    const referrer = document.referrer;
    const cameFromVanta = referrer ? new URL(referrer).origin === window.location.origin : false;

    if (cameFromVanta && window.history.length > 1) {
      window.history.scrollRestoration = "auto";
      window.history.back();
      return;
    }

    window.location.href = "/#productos";
  }

  return (
    <button
      type="button"
      onClick={handleBack}
      className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-white/58 transition duration-300 hover:text-vanta-blue"
    >
      <ArrowLeft size={16} />
      Volver a VANTA
    </button>
  );
}
