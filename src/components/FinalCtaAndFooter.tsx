import { ArrowRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface FinalCtaAndFooterProps {
  onRequestTrial: () => void;
  onOpenPrivacy: () => void;
}

export function FinalCtaAndFooter({ onRequestTrial, onOpenPrivacy }: FinalCtaAndFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* Final Call To Action */}
      <section className="py-16 sm:py-24 bg-slate-950 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-6 mx-auto max-w-3xl">
            Este curso puede ser diferente. Empieza hoy a mejorar tus matemáticas.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto mb-8">
            Da el primer paso con una sesión de evaluación gratuita y comprueba cómo unas
            explicaciones claras cambian tu seguridad frente a la asignatura.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <button
              type="button"
              onClick={onRequestTrial}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              Solicita tu primera clase gratuita
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-sm text-slate-300">
            <Mail aria-hidden="true" className="w-4 h-4 text-amber-400" />
            <span>Correo de contacto:</span>
            <span className="font-mono text-white">{SITE_CONFIG.contactEmail}</span>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-base font-bold text-white">
              Profemates<span className="text-blue-500">JMJ</span>
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Clases particulares de Matemáticas online para ESO y Bachillerato ·{' '}
              {SITE_CONFIG.contactEmail}
            </p>
          </div>

          <nav
            aria-label="Enlaces del pie de página"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm"
          >
            <a href="#servicios" className="hover:text-white transition-colors">
              Servicios
            </a>
            <a href="#metodologia" className="hover:text-white transition-colors">
              Metodología
            </a>
            <a href="#profesor" className="hover:text-white transition-colors">
              Tu profesor
            </a>
            <a href="#preguntas-frecuentes" className="hover:text-white transition-colors">
              Preguntas frecuentes
            </a>
            <a href="#contacto" className="hover:text-white transition-colors">
              Contacto
            </a>
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Política de privacidad
            </button>
          </nav>

          <p className="text-xs text-slate-500 tabular-nums">
            © {currentYear} ProfematesJMJ. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  );
}
