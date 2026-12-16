import { Award, CheckCircle2, Compass, GraduationCap } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../data/mathContent';

export function WhyAndTeacherSection() {
  return (
    <section id="profesor" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-16">
        {/* Why ProfematesJMJ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-700 mb-2">
              ¿Por qué elegir ProfematesJMJ?
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-4">
              Rigor técnico, vocación docente y trato cercano
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Combinamos la solidez analítica de la ingeniería con la pedagogía especializada para
              que cada estudiante entienda qué está haciendo y por qué funciona.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 bg-white border border-slate-200 rounded-xl p-4"
              >
                <CheckCircle2
                  aria-hidden="true"
                  className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                />
                <p className="text-sm text-slate-700 leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tu profesor Spotlight */}
        <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-amber-400 mb-2">Tu profesor</p>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4">
                Acompañamiento directo de un especialista en Matemáticas
              </h3>
              <p className="text-slate-300 text-base leading-relaxed mb-4">
                Soy <strong className="text-white font-semibold">Ingeniero Mecánico</strong> y
                cuento con el{' '}
                <strong className="text-white font-semibold">
                  Máster de Formación del Profesorado en la especialidad de Matemáticas
                </strong>
                . Llevo <strong className="text-white font-semibold">13 años</strong> ayudando a
                estudiantes de ESO y Bachillerato a superar el bloqueo frente a las asignaturas
                científicas.
              </p>
              <p className="text-slate-300 text-base leading-relaxed mb-6">
                Mi enfoque parte de una idea sencilla: cuando un alumno comprende la lógica detrás
                de una fórmula y la entrena de forma guiada, deja de memorizar a ciegas y empieza a
                disfrutar resolviendo problemas por sí mismo.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800">
                <div className="flex items-start gap-3">
                  <Award aria-hidden="true" className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white tabular-nums">13 años</p>
                    <p className="text-xs text-slate-400">Experiencia docente</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Compass aria-hidden="true" className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-white">Ingeniero Mecánico</p>
                    <p className="text-xs text-slate-400">Formación técnica</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <GraduationCap
                    aria-hidden="true"
                    className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-sm font-semibold text-white">Máster Profesorado</p>
                    <p className="text-xs text-slate-400">Especialidad Matemáticas</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Credential & Engineering Blueprint Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                <div className="flex items-center justify-between text-xs text-slate-400 pb-4 border-b border-slate-800">
                  <span>Perfil docente · ProfematesJMJ</span>
                  <span className="font-mono text-amber-400">ESO / Bachillerato</span>
                </div>

                {/* Clean Technical Geometry & Calculus Blueprint SVG */}
                <div className="py-5">
                  <svg
                    viewBox="0 0 320 180"
                    className="w-full h-auto"
                    role="img"
                    aria-label="Diagrama geométrico de vectores, trigonometría y cálculo"
                  >
                    <rect
                      x="8"
                      y="8"
                      width="304"
                      height="164"
                      rx="10"
                      fill="#0B1324"
                      stroke="#1E293B"
                    />
                    {/* Grid lines */}
                    <g stroke="#1E293B" strokeWidth="1">
                      <line x1="8" y1="50" x2="312" y2="50" />
                      <line x1="8" y1="90" x2="312" y2="90" />
                      <line x1="8" y1="130" x2="312" y2="130" />
                      <line x1="84" y1="8" x2="84" y2="172" />
                      <line x1="160" y1="8" x2="160" y2="172" />
                      <line x1="236" y1="8" x2="236" y2="172" />
                    </g>
                    {/* Right triangle & circle geometry */}
                    <circle
                      cx="120"
                      cy="95"
                      r="52"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="1.5"
                      strokeDasharray="4 3"
                    />
                    <polygon
                      points="78,125 178,125 178,55"
                      fill="rgba(37, 99, 235, 0.16)"
                      stroke="#60A5FA"
                      strokeWidth="2"
                    />
                    <rect
                      x="166"
                      y="113"
                      width="12"
                      height="12"
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="1.5"
                    />
                    {/* Angle arc */}
                    <path
                      d="M 102 125 A 24 24 0 0 0 98 111"
                      fill="none"
                      stroke="#FBBF24"
                      strokeWidth="2"
                    />
                    <text x="108" y="118" fill="#FBBF24" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      α
                    </text>
                    <text x="195" y="72" fill="#E2E8F0" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      sen²α + cos²α = 1
                    </text>
                    <text x="195" y="96" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      ∫ a·xⁿ dx
                    </text>
                    <text x="195" y="120" fill="#94A3B8" fontSize="11" fontFamily="IBM Plex Mono, monospace">
                      det(A) ≠ 0
                    </text>
                  </svg>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-2 text-sm text-slate-300">
                  <p className="flex items-center justify-between">
                    <span className="text-slate-400">Modalidad</span>
                    <span className="font-medium text-white">100 % Online en directo</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span className="text-slate-400">Formato</span>
                    <span className="font-medium text-white">Atención individualizada</span>
                  </p>
                  <p className="flex items-center justify-between">
                    <span className="text-slate-400">Primera sesión</span>
                    <span className="font-medium text-amber-400">Prueba gratuita</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
