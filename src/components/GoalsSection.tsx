import { ArrowUpRight } from 'lucide-react';
import { GOAL_ITEMS, HelpTypeOption } from '../data/mathContent';

interface GoalsSectionProps {
  onSelectGoal: (helpType: HelpTypeOption) => void;
}

export function GoalsSection({ onSelectGoal }: GoalsSectionProps) {
  return (
    <section id="objetivos" className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-blue-700 mb-2">Objetivos académicos</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            ¿Qué podemos conseguir contigo?
          </h2>
          <p className="text-base text-slate-600 mt-3 leading-relaxed">
            Cada estudiante parte de una situación distinta. Adaptamos el enfoque de las sesiones al
            objetivo prioritario del curso.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GOAL_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectGoal(item.helpOption)}
              className="group text-left flex flex-col justify-between bg-white border border-slate-200 hover:border-blue-700 rounded-2xl p-6 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
                    0{idx + 1}.
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition-colors"
                  />
                </div>
                <h3 className="text-lg font-bold text-slate-950 mb-2.5 group-hover:text-blue-700 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </div>

              <span className="mt-6 pt-4 border-t border-slate-100 text-xs font-semibold text-blue-700 inline-flex items-center gap-1">
                Solicitar este objetivo
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
