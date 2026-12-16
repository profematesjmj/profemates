import { useState } from 'react';
import { MonitorPlay } from 'lucide-react';
import onlineWhiteboardImage from '../assets/images/online_whiteboard_session_1797410267914.jpg';
import { ONLINE_ADVANTAGES } from '../data/mathContent';

export function OnlineClassesSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="clases-online" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Visual Showcase */}
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 aspect-video">
              {!imageError ? (
                <img
                  src={onlineWhiteboardImage}
                  alt="Pantalla de ordenador mostrando una pizarra digital interactiva de matemáticas con derivadas, funciones e integrales"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-blue-50">
                  <MonitorPlay className="w-12 h-12 text-blue-700 mb-3" />
                  <p className="text-base font-semibold text-slate-900">
                    Pizarra digital compartida en tiempo real
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Advantages List */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <p className="text-sm font-semibold text-blue-700 mb-2">Clases 100 % online</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-4">
              Toda la eficacia de una clase particular, desde casa
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Nuestra aula digital está pensada para que aprender Matemáticas a distancia sea tan
              cercano y visual como sentarse frente a frente con el profesor.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5">
              {ONLINE_ADVANTAGES.map((advantage) => (
                <div key={advantage.title} className="border-t border-slate-200 pt-3.5">
                  <h3 className="text-base font-bold text-slate-950 mb-1">{advantage.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{advantage.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
