"use client";

import { MessageCircle } from "lucide-react";
import { CLINIC_CONFIG } from "@/config/clinic";

const WHATSAPP_URL = CLINIC_CONFIG.getWhatsAppUrl(
  "Hello NAS Clinic, I would like to enquire about a consultation."
);

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center gap-3 sm:bottom-8 sm:right-8">
      <div className="hidden items-center rounded-full border border-[var(--color-border-hairline)] bg-white px-4 py-2 shadow-[var(--shadow-whisper)] sm:flex">
        <span
          aria-hidden="true"
          className="mr-2 h-2 w-2 rounded-full bg-[var(--color-teal)]"
        />
        <span className="font-[family-name:var(--font-manrope)] text-[12px] font-semibold text-[var(--color-navy)]">
          Chat with Clinic
        </span>
      </div>

      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with NAS Clinic on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-teal)] text-white shadow-[var(--shadow-cta)] transition-transform duration-200 hover:scale-105 hover:bg-[var(--color-teal-dark)]"
      >
        <MessageCircle aria-hidden="true" className="h-6 w-6" />
      </a>
    </div>
  );
}
