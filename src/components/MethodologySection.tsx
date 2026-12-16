import { METHODOLOGY_STEPS } from '../data/mathContent';

export function MethodologySection() {
  return (
    <section id="metodologia" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky/Summary Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-700 mb-2">Nuestra metodología</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-5">
              Un método práctico para entender de verdad y ganar autonomía
            </h2>

            <p className="text-base text-slate-600 leading-relaxed mb-6">
              Las sesiones se imparten mediante herramientas digitales, pizarra online interactiva y
              recursos compartidos en tiempo real, permitiendo una interacción directa y constante
              entre profesor y alumno.
            </p>

            <blockquote className="bg-slate-950 text-white rounded-2xl p-6 mb-8">
              <p className="text-base sm:text-lg font-medium leading-relaxed">
                «No basta con ver cómo se resuelve un ejercicio. Hay que intentarlo, equivocarse,
                corregir y volver a practicar».
              </p>
            </blockquote>

            {/* Crisp Mathematical Coordinate Illustration (SVG) */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
              <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                <span className="font-semibold text-slate-700">
                  Visualización en pizarra interactiva
                </span>
                <span className="font-mono">f(x) = x³ − 3x</span>
              </div>
              <svg
                viewBox="0 0 360 170"
                className="w-full h-auto"
                role="img"
                aria-label="Representación gráfica de función cúbica y recta tangente en pizarra matemática"
              >
                {/* Coordinate grid */}
                <g stroke="#E2E8F0" strokeWidth="1">
                  <line x1="0" y1="35" x2="360" y2="35" />
                  <line x1="0" y1="85" x2="360" y2="85" />
                  <line x1="0" y1="135" x2="360" y2="135" />
                  <line x1="60" y1="0" x2="60" y2="170" />
                  <line x1="120" y1="0" x2="120" y2="170" />
                  <line x1="180" y1="0" x2="180" y2="170" />
                  <line x1="240" y1="0" x2="240" y2="170" />
                  <line x1="300" y1="0" x2="300" y2="170" />
                </g>
                {/* Axes */}
                <line x1="15" y1="85" x2="345" y2="85" stroke="#64748B" strokeWidth="1.5" />
                <line x1="180" y1="10" x2="180" y2="160" stroke="#64748B" strokeWidth="1.5" />
                {/* Cubic curve */}
                <path
                  d="M 55 155 C 105 15, 145 25, 180 85 C 215 145, 255 155, 305 15"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                {/* Tangent line */}
                <line
                  x1="92"
                  y1="42"
                  x2="168"
                  y2="42"
                  stroke="#D97706"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle cx="130" cy="42" r="4.5" fill="#D97706" />
                <circle cx="230" cy="128" r="4.5" fill="#1D4ED8" />
                <text x="137" y="34" fill="#0F172A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  f′(−1) = 0
                </text>
                <text x="238" y="132" fill="#0F172A" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                  mín (1, −2)
                </text>
              </svg>
            </div>
          </div>

          {/* Right 6-Step Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-6"
              >
                <span className="inline-block text-sm font-mono font-semibold text-blue-700 tabular-nums mb-3">
                  {step.number}
                </span>
                <h3 className="text-lg font-bold text-slate-950 mb-2 leading-snug">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
