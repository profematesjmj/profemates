import { FormEvent, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import {
  COURSE_OPTIONS,
  CourseOption,
  HELP_TYPE_OPTIONS,
  HelpTypeOption,
} from '../data/mathContent';
import {
  ContactDeliveryError,
  isEmailDeliveryConfigured,
  sendContactRequest,
} from '../services/contactService';

interface ContactSectionProps {
  preselectedCourse: CourseOption | '';
  preselectedHelpType: HelpTypeOption | '';
  onOpenPrivacy: () => void;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  course?: string;
  helpType?: string;
  message?: string;
  privacyAccepted?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({
  preselectedCourse,
  preselectedHelpType,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState<CourseOption | ''>(preselectedCourse);
  const [helpType, setHelpType] = useState<HelpTypeOption | ''>(preselectedHelpType);
  const [message, setMessage] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  // Antispam: honeypot invisible y control de tiempo mínimo de interacción
  const [honeypot, setHoneypot] = useState('');
  const formLoadedAtRef = useRef<number>(Date.now());

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (preselectedCourse) {
      setCourse(preselectedCourse);
    }
  }, [preselectedCourse]);

  useEffect(() => {
    if (preselectedHelpType) {
      setHelpType(preselectedHelpType);
    }
  }, [preselectedHelpType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Introduce tu nombre y apellidos.';
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = 'Introduce un correo electrónico válido.';
    }

    const digitsOnly = phone.replace(/[^\d]/g, '');
    if (digitsOnly.length < 9 || digitsOnly.length > 15) {
      nextErrors.phone = 'Introduce un número de teléfono o WhatsApp válido (mínimo 9 dígitos).';
    }

    if (!course) {
      nextErrors.course = 'Selecciona el curso del alumno.';
    }

    if (!helpType) {
      nextErrors.helpType = 'Selecciona el tipo de ayuda que necesitas.';
    }

    if (message.trim().length < 10) {
      nextErrors.message =
        'Cuéntanos brevemente en qué temas necesitas apoyo (mínimo 10 caracteres).';
    }

    if (!privacyAccepted) {
      nextErrors.privacyAccepted = 'Debes aceptar la política de privacidad para enviar la solicitud.';
    }

    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitStatus('idle');
    setStatusMessage('');

    // Protección antispam 1: campo trampa (honeypot)
    if (honeypot.trim() !== '') {
      setSubmitStatus('error');
      setStatusMessage('No se ha podido validar el envío automático.');
      return;
    }

    // Protección antispam 2: tiempo mínimo humano (> 2 segundos desde carga)
    if (Date.now() - formLoadedAtRef.current < 2000) {
      setSubmitStatus('error');
      setStatusMessage('Por favor, revisa los datos del formulario antes de enviarlo.');
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      await sendContactRequest({
        fullName,
        email,
        phone,
        course: course as CourseOption,
        helpType: helpType as HelpTypeOption,
        message,
      });

      setSubmitStatus('success');
      setStatusMessage(
        '¡Solicitud enviada correctamente! Recibirás respuesta muy pronto para coordinar tu primera clase gratuita.',
      );
      setFullName('');
      setEmail('');
      setPhone('');
      setCourse('');
      setHelpType('');
      setMessage('');
      setPrivacyAccepted(false);
      setErrors({});
    } catch (error) {
      setSubmitStatus('error');
      if (error instanceof ContactDeliveryError) {
        setStatusMessage(error.message);
      } else {
        setStatusMessage(
          'Ha ocurrido un problema inesperado al enviar el formulario. Por favor, inténtalo de nuevo.',
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const deliveryReady = isEmailDeliveryConfigured();

  return (
    <section id="contacto" className="py-16 sm:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-700 mb-2">Contacto y reserva</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-4">
              Solicita información o reserva tu clase gratuita
            </h2>
            <p className="text-base text-slate-600 leading-relaxed mb-8">
              Completa el formulario y cuéntanos el curso del alumno y sus objetivos. Nos pondremos
              en contacto contigo para acordar el día y la hora que mejor os vengan.
            </p>

            <div className="space-y-4 border-t border-slate-200 pt-6">
              <div className="flex items-start gap-3.5">
                <Mail aria-hidden="true" className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-slate-950">Correo directo</p>
                  <p className="text-sm text-slate-600 font-mono">{SITE_CONFIG.contactEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck
                  aria-hidden="true"
                  className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-950">
                    Primera sesión sin compromiso
                  </p>
                  <p className="text-sm text-slate-600">
                    Valoramos el nivel inicial y resolvemos todas las dudas de padres y estudiantes.
                  </p>
                </div>
              </div>
            </div>

            {!deliveryReady && (
              <div className="mt-6 bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900 leading-relaxed">
                <p className="font-semibold mb-1">Nota técnica de despliegue (EmailJS)</p>
                <p>
                  El formulario está conectado al servicio de envío real, pendiente de añadir las
                  variables <code className="font-mono">VITE_EMAILJS_SERVICE_ID</code>,{' '}
                  <code className="font-mono">VITE_EMAILJS_TEMPLATE_ID</code> y{' '}
                  <code className="font-mono">VITE_EMAILJS_PUBLIC_KEY</code> en el entorno para
                  activar la entrega directa a {SITE_CONFIG.contactEmail}.
                </p>
              </div>
            )}
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-5"
            >
              {/* Campo oculto antispam (Honeypot) */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="companyWebsite">No rellenar este campo</label>
                <input
                  id="companyWebsite"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Nombre y apellidos <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ej. Laura García Martínez"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    aria-invalid={Boolean(errors.fullName)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.fullName ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="tu@correo.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.email ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Teléfono / WhatsApp <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="Ej. 612 345 678"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    aria-invalid={Boolean(errors.phone)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.phone ? 'border-red-500' : 'border-slate-300'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="course"
                    className="block text-sm font-semibold text-slate-900 mb-1.5"
                  >
                    Curso del alumno <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="course"
                    name="course"
                    required
                    value={course}
                    onChange={(e) => {
                      setCourse(e.target.value as CourseOption | '');
                      if (errors.course) setErrors((prev) => ({ ...prev, course: undefined }));
                    }}
                    aria-invalid={Boolean(errors.course)}
                    className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                      errors.course ? 'border-red-500' : 'border-slate-300'
                    }`}
                  >
                    <option value="">Selecciona un curso</option>
                    {COURSE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.course && (
                    <p className="mt-1.5 text-xs text-red-700" role="alert">
                      {errors.course}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="helpType"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Tipo de ayuda que necesita <span className="text-red-600">*</span>
                </label>
                <select
                  id="helpType"
                  name="helpType"
                  required
                  value={helpType}
                  onChange={(e) => {
                    setHelpType(e.target.value as HelpTypeOption | '');
                    if (errors.helpType) setErrors((prev) => ({ ...prev, helpType: undefined }));
                  }}
                  aria-invalid={Boolean(errors.helpType)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                    errors.helpType ? 'border-red-500' : 'border-slate-300'
                  }`}
                >
                  <option value="">Selecciona una opción</option>
                  {HELP_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                {errors.helpType && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.helpType}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-semibold text-slate-900 mb-1.5"
                >
                  Mensaje <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Cuéntanos qué temas os cuestan más, fechas aproximadas de examen o vuestra disponibilidad horaria."
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 ${
                    errors.message ? 'border-red-500' : 'border-slate-300'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacyAccepted}
                    onChange={(e) => {
                      setPrivacyAccepted(e.target.checked);
                      if (errors.privacyAccepted) {
                        setErrors((prev) => ({ ...prev, privacyAccepted: undefined }));
                      }
                    }}
                    className="mt-1 w-4 h-4 text-blue-700 border-slate-300 rounded focus:ring-blue-700"
                  />
                  <span className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    He leído y acepto la{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-800 cursor-pointer"
                    >
                      política de privacidad
                    </button>{' '}
                    para que ProfematesJMJ responda a mi solicitud de información.
                  </span>
                </label>
                {errors.privacyAccepted && (
                  <p className="mt-1.5 text-xs text-red-700" role="alert">
                    {errors.privacyAccepted}
                  </p>
                )}
              </div>

              {submitStatus === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-xl p-4 text-sm"
                >
                  <CheckCircle2 aria-hidden="true" className="w-5 h-5 text-emerald-700 shrink-0" />
                  <p>{statusMessage}</p>
                </div>
              )}

              {submitStatus === 'error' && (
                <div
                  role="alert"
                  className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-900 rounded-xl p-4 text-sm"
                >
                  <AlertCircle aria-hidden="true" className="w-5 h-5 text-red-700 shrink-0" />
                  <p>{statusMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 disabled:cursor-not-allowed rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2"
              >
                <Send aria-hidden="true" className="w-4 h-4" />
                {isSubmitting ? 'Enviando solicitud...' : 'Enviar solicitud de información'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
