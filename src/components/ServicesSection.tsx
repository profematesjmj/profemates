import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CourseOption, SERVICE_STAGES } from '../data/mathContent';

interface ServicesSectionProps {
  onSelectCourse: (course: CourseOption) => void;
}

export function ServicesSection({ onSelectCourse }: ServicesSectionProps) {
  const [activeStage, setActiveStage] = useState<'all' | 'eso' | 'bachillerato'>('all');

  const visibleStages =
    activeStage === 'all'
      ? SERVICE_STAGES
      : SERVICE_STAGES.filter((stage) => stage.id === activeStage);

  return (
    <section id="servicios" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-blue-700 mb-2">Nuestros servicios</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
              Clases de Matemáticas adaptadas a cada etapa educativa
            </h2>
            <p className="text-base text-slate-600 mt-3 leading-relaxed">
              Trabajamos el temario completo de cada curso con material adaptado al ritmo y a los
              criterios de evaluación de tu centro.
            </p>
          </div>

          {/* Interactive Stage Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filtrar por etapa educativa"
            className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeStage === 'all'}
              onClick={() => setActiveStage('all')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeStage === 'all'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Todas las etapas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeStage === 'eso'}
              onClick={() => setActiveStage('eso')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeStage === 'eso'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              ESO
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeStage === 'bachillerato'}
              onClick={() => setActiveStage('bachillerato')}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeStage === 'bachillerato'
                  ? 'bg-white text-slate-950 shadow-sm'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              Bachillerato
            </button>
          </div>
        </div>

        <div
          className={`grid grid-cols-1 ${
            visibleStages.length > 1 ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-3xl'
          } gap-8`}
        >
          {visibleStages.map((stage, index) => (
            <article
              key={stage.id}
              className="flex flex-col justify-between bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="text-sm font-mono font-semibold text-blue-700 tabular-nums">
                    0{index + 1}. {stage.shortLabel}
                  </span>
                </div>

                <h3 className="text-2xl font-bold text-slate-950 mb-3">{stage.title}</h3>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                  {stage.description}
                </p>

                {/* Courses Selection Buttons */}
                <div className="mb-6">
                  <p className="text-xs font-semibold text-slate-500 mb-2.5">
                    Cursos disponibles (pulsa un curso para solicitar plaza):
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {stage.courses.map((course) => (
                      <button
                        key={course}
                        type="button"
                        onClick={() => onSelectCourse(course)}
                        className="px-3 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-200 hover:border-blue-700 hover:text-blue-700 rounded-lg transition-colors text-center whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                      >
                        {course}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Curriculum Topics */}
                <div className="pt-5 border-t border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 mb-3">
                    Contenidos principales:
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                    {stage.topics.map((topic) => (
                      <li
                        key={topic}
                        className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug"
                      >
                        <Check
                          aria-hidden="true"
                          className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                        />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <code className="text-xs font-mono text-slate-500 truncate">
                  {stage.formulaPreview}
                </code>
                <button
                  type="button"
                  onClick={() => onSelectCourse(stage.courses[0])}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
                >
                  Consultar {stage.title}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
