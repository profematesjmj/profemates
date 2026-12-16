import { useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import heroMathImage from '../assets/images/hero_math_digital_1797410267637.jpg';

interface HeroSectionProps {
  onReserveFreeClass: () => void;
}

export function HeroSection({ onReserveFreeClass }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="inicio"
      className="bg-slate-950 text-white border-b border-slate-800 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 lg:pt-20 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition & Primary Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-amber-400 tracking-wide mb-4">
              Clases particulares de Matemáticas online · ESO y Bachillerato
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.1] text-white mb-6">
              Domina las matemáticas. Mejora tus resultados
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mb-6 max-w-xl">
              Clases particulares de Matemáticas online para ESO y Bachillerato. Aprende a
              comprender, practicar y resolver con seguridad.
            </p>

            <blockquote className="text-sm sm:text-base text-slate-200 bg-slate-900/80 border border-slate-800 rounded-xl p-4 sm:p-5 mb-8 leading-relaxed">
              «Las matemáticas se aprenden practicando. Te enseñamos a entenderlas, dominar los
              procedimientos y conseguir resultados».
            </blockquote>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <button
                type="button"
                onClick={onReserveFreeClass}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Reserva tu clase gratuita
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-slate-900 hover:bg-slate-800 border border-slate-700 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                Conoce nuestras clases
              </a>
            </div>
          </div>

          {/* Right Column: Editorial EdTech Visual */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 min-h-[280px] sm:min-h-[360px] lg:min-h-[440px]">
              {!imageError ? (
                <img
                  src={heroMathImage}
                  alt="Tableta digital con gráficas de funciones, fórmulas algebraicas y geometría en una clase online de matemáticas"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
                  <Calculator className="w-12 h-12 text-amber-400 mb-4" />
                  <p className="text-lg font-semibold text-white">
                    Pizarra digital interactiva y aprendizaje paso a paso
                  </p>
                  <p className="text-sm text-slate-400 mt-2 font-mono">
                    f(x) = x² · lim (sin x / x) = 1
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Highlighted Value Strip */}
        <div className="mt-12 pt-8 border-t border-slate-800/90 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-4">
            <p className="text-xl sm:text-2xl font-bold text-white tabular-nums">
              13 años de experiencia
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Trayectoria docente especializada en Matemáticas de secundaria y bachillerato.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-4">
            <p className="text-xl sm:text-2xl font-bold text-white tabular-nums">
              Clases 100 % online
            </p>
            <p className="text-sm text-slate-400 mt-1">
              En directo, con pizarra interactiva compartida y sin desplazamientos.
            </p>
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-xl px-5 py-4">
            <p className="text-xl sm:text-2xl font-bold text-amber-400">
              Primera clase GRATIS
            </p>
            <p className="text-sm text-slate-400 mt-1">
              Evaluación inicial de nivel y sesión de prueba sin coste ni compromiso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
