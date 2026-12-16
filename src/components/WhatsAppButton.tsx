import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';

interface WhatsAppButtonProps {
  onFallbackContact: () => void;
}

export function WhatsAppButton({ onFallbackContact }: WhatsAppButtonProps) {
  const whatsappUrl = getWhatsAppUrl();

  if (whatsappUrl) {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp con ProfematesJMJ"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-full shadow-lg transition-transform hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
      >
        <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onFallbackContact}
      aria-label="Solicitar contacto directo o WhatsApp"
      title="Solicitar información por formulario o WhatsApp"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-full shadow-lg transition-transform hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
    >
      <MessageCircle aria-hidden="true" className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline whitespace-nowrap">Consultar</span>
    </button>
  );
}
