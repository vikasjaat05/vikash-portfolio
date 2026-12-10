"use client";

import { useEffect, useState } from "react";
import { MessageSquareText } from "lucide-react";
import { CHAT_BUBBLE } from "@/lib/constants/navigation";
import { CONTACT } from "@/lib/constants/site";

/** Round chat button, bottom right. A greeting bubble shows briefly near the top of the page. */
export function FloatingChat() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    const show = setTimeout(() => {
      if (window.scrollY < 300) setBubble(true);
    }, 2200);
    const onScroll = () => {
      if (window.scrollY > 300) setBubble(false);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      clearTimeout(show);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-3 sm:bottom-6 sm:right-6">
      <p
        aria-hidden={!bubble}
        className={`hidden rounded-[12px] bg-[var(--hv2-dark)] px-4 py-2.5 text-[13px] text-white shadow-[0_14px_30px_-14px_rgba(0,0,0,0.6)] transition-all duration-500 sm:block ${
          bubble ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0"
        }`}
      >
        {CHAT_BUBBLE}
      </p>
      <a
        href={CONTACT.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Vikash on WhatsApp"
        className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[var(--hv2-dark)] text-white shadow-[0_14px_30px_-12px_rgba(0,0,0,0.7)] ring-1 ring-white/10 transition-transform duration-500 hover:scale-105"
      >
        <MessageSquareText size={20} aria-hidden="true" />
      </a>
    </div>
  );
}
