import { MessageCircle } from "lucide-react";
import { CONTACT } from "../../config/site";

const WHATSAPP = CONTACT.whatsapp;
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(CONTACT.whatsappMessage)}`;

export default function StickyCallButton() {
  return (
    <a
      href={WHATSAPP_HREF}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 md:hidden flex items-center gap-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold px-7 py-3.5 rounded-full shadow-hero transition-all duration-200 active:scale-95"
      aria-label="Chat on WhatsApp"
    >
      <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
        <MessageCircle size={16} className="fill-white" />
      </div>
      <span className="text-base">WhatsApp</span>
    </a>
  );
}
