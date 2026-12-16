import { ArrowRight, MessageSquareQuote, SlidersHorizontal } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface TestimonialsAndPricingSectionProps {
  onRequestInfo: () => void;
}

export function TestimonialsAndPricingSection({
  onRequestInfo,
}: TestimonialsAndPricingSectionProps) {
  const { testimonials, pricingPlans } = SITE_CONFIG;

  return (
    <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Testimonials Ready Container (Zero fabricated reviews) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700 mb-3">
              <MessageSquareQuote aria-hidden="true" className="w-4 h-4" />
              <span>Experiencias de familias y alumnos</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              Opiniones verificadas
            </h2>

            {testimonials.length > 0 ? (
              <div className="space-y-4 mt-4">
                {testimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4"
                  >
                    <p className="text-sm text-slate-700 leading-relaxed mb-3">«{item.quote}»</p>
                    <footer className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-900">{item.authorName}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.authorRole}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{item.course}</span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            ) : (
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Este espacio está reservado exclusivamente para compartir testimonios reales de
                familias y estudiantes que hayan cursado clases en ProfematesJMJ. No publicamos
                valoraciones ni cifras inventadas: la mejor forma de conocernos es probar la primera
                clase gratuita.
              </p>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={onRequestInfo}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              Comprueba nuestro método en tu primera clase gratis
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Pricing Ready Container (Zero fabricated prices) */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-blue-700 mb-3">
              <SlidersHorizontal aria-hidden="true" className="w-4 h-4" />
              <span>Organización y modalidades</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-950 mb-3">
              Tarifas a medida según nivel y frecuencia
            </h2>

            {pricingPlans.length > 0 ? (
              <div className="space-y-4 mt-4">
                {pricingPlans.map((plan) => (
                  <div
                    key={plan.id}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-4"
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="font-bold text-slate-950">{plan.title}</h3>
                      <span className="font-mono font-semibold text-blue-700 tabular-nums">
                        {plan.priceLabel}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mb-2">{plan.subtitle}</p>
                    <ul className="text-sm text-slate-700 space-y-1">
                      {plan.features.map((feat) => (
                        <li key={feat}>· {feat}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Cada alumno necesita una dedicación distinta según su curso (ESO o Bachillerato), si
                prepara una recuperación puntual o busca seguimiento semanal continuo. Te
                informamos de las opciones y horarios disponibles tras la sesión inicial gratuita,
                sin compromiso.
              </p>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <button
              type="button"
              onClick={onRequestInfo}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              Solicitar información personalizada
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
