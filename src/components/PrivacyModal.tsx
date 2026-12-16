import { useEffect } from 'react';
import { X } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

interface PrivacyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PrivacyModal({ isOpen, onClose }: PrivacyModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <h2 id="privacy-modal-title" className="text-xl font-bold text-slate-950">
            Política de privacidad y tratamiento de datos
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar política de privacidad"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-slate-600 leading-relaxed">
          <p>
            En <strong className="text-slate-900">ProfematesJMJ</strong> respetamos tu privacidad y
            tratamos los datos personales facilitados a través del formulario de contacto conforme al
            Reglamento General de Protección de Datos (RGPD) y la LOPDGDD.
          </p>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">1. Responsable del tratamiento</h3>
            <p>
              ProfematesJMJ · Correo electrónico de contacto:{' '}
              <span className="font-mono text-slate-900">{SITE_CONFIG.contactEmail}</span>.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">2. Finalidad de los datos</h3>
            <p>
              Atender tu solicitud de información, coordinar la primera clase de prueba gratuita y
              organizar las sesiones particulares de Matemáticas online solicitadas.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">3. Conservación y cesión</h3>
            <p>
              Tus datos no se ceden a terceros ni se utilizan para envíos publicitarios no
              solicitados. Se conservan únicamente el tiempo necesario para gestionar la consulta o
              la relación educativa.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 mb-1">4. Derechos</h3>
            <p>
              Puedes ejercer tus derechos de acceso, rectificación, supresión y oposición escribiendo
              directamente a <span className="font-mono">{SITE_CONFIG.contactEmail}</span>.
            </p>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
