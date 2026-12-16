export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  course: string;
  quote: string;
}

export interface PricingOption {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  features: string[];
}

export const SITE_CONFIG = {
  brandName: 'ProfematesJMJ',
  contactEmail: 'profematesjmj@gmail.com',

  /**
   * Configuración de WhatsApp:
   * Define VITE_WHATSAPP_NUMBER en tu archivo .env (ej: 34612345678)
   * o escribe aquí el número con código de país sin '+' ni espacios.
   */
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.trim() || '',

  /**
   * Configuración de EmailJS para el envío real desde el navegador sin servidor:
   * Obtén estos 3 identificadores en https://www.emailjs.com/
   */
  emailJs: {
    serviceId: (import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined)?.trim() || '',
    templateId: (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined)?.trim() || '',
    publicKey: (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined)?.trim() || '',
  },

  /**
   * Opcional: Endpoint propio (por ejemplo /api/contact en Vercel Serverless)
   */
  contactEndpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '',

  /**
   * Espacio preparado para añadir testimonios reales en el futuro.
   * Mantener vacío hasta disponer de reseñas verificadas de familias y alumnos.
   */
  testimonials: [] as TestimonialItem[],

  /**
   * Espacio preparado para añadir tarifas reales en el futuro.
   * Mantener vacío si se prefiere informar de las tarifas de forma personalizada.
   */
  pricingPlans: [] as PricingOption[],
};

export function getWhatsAppUrl(customMessage?: string): string | null {
  const cleaned = SITE_CONFIG.whatsappNumber.replace(/[^\d]/g, '');
  if (!cleaned) return null;
  const message =
    customMessage ||
    'Hola, me gustaría solicitar información sobre las clases particulares de Matemáticas online de ProfematesJMJ y la primera clase gratuita.';
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
