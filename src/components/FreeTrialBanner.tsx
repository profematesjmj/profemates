import { ArrowRight } from 'lucide-react';

interface FreeTrialBannerProps {
  onReserveFreeClass: () => void;
}

export function FreeTrialBanner({ onReserveFreeClass }: FreeTrialBannerProps) {
  return (
    <section
      id="clase-gratuita"
      className="py-16 sm:py-20 bg-blue-700 text-white border-b border-blue-800"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-sm font-semibold text-amber-300 mb-3">
          Primera clase de prueba sin coste ni compromiso
        </p>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-5 mx-auto max-w-3xl">
          ¿Quieres comprobar cómo trabajamos?
        </h2>
        <p className="text-base sm:text-lg text-blue-100 leading-relaxed max-w-2xl mx-auto mb-8">
          Reserva tu primera clase de prueba gratuita y descubre una nueva forma de aprender
          Matemáticas. Conoceremos tu nivel, identificaremos tus dificultades y te explicaremos
          cómo podemos ayudarte.
        </p>
        <button
          type="button"
          onClick={onReserveFreeClass}
          className="inline-flex items-center justify-center gap-2 px-7 py-4 text-base font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-blue-700"
        >
          Quiero mi clase gratuita
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}
