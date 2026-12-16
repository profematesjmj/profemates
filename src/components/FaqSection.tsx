import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/mathContent';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      id="preguntas-frecuentes"
      className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <p className="text-sm font-semibold text-blue-700 mb-2">Preguntas frecuentes</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Resolvemos las dudas más habituales de padres y alumnos
          </h2>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(index)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left font-semibold text-slate-950 hover:bg-slate-50 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-inset"
                  >
                    <span className="text-base">{item.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-blue-700' : ''
                      }`}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
