"use client";

import { Phone, MessageCircle } from "lucide-react";
import { telHref, whatsappHref } from "@/lib/utils";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={telHref()}
        aria-label="Call Githaka Ranch now"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-700 text-white shadow-tag transition hover:scale-105 hover:bg-primary-800 active:scale-95"
      >
        <Phone size={24} aria-hidden />
      </a>
      <a
        href={whatsappHref(
          "Hello Githaka Ranch, I'd like to inquire about your livestock."
        )}
        aria-label="Chat with Githaka Ranch on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-tag transition hover:scale-105 hover:brightness-95 active:scale-95"
      >
        <MessageCircle size={26} aria-hidden />
      </a>
    </div>
  );
}
