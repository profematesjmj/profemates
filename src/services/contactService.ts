import emailjs from '@emailjs/browser';
import { SITE_CONFIG } from '../config/siteConfig';
import { CourseOption, HelpTypeOption } from '../data/mathContent';

export interface ContactSubmissionPayload {
  fullName: string;
  email: string;
  phone: string;
  course: CourseOption;
  helpType: HelpTypeOption;
  message: string;
}

export class ContactDeliveryError extends Error {
  public readonly code: 'NOT_CONFIGURED' | 'DUPLICATE' | 'SPAM_DETECTED' | 'NETWORK_ERROR';

  constructor(
    message: string,
    code: 'NOT_CONFIGURED' | 'DUPLICATE' | 'SPAM_DETECTED' | 'NETWORK_ERROR',
  ) {
    super(message);
    this.name = 'ContactDeliveryError';
    this.code = code;
  }
}

const DUPLICATE_COOLDOWN_MS = 60_000;
const STORAGE_KEY = 'profematesjmj_last_submission';

function buildFingerprint(payload: ContactSubmissionPayload): string {
  return [
    payload.email.trim().toLowerCase(),
    payload.course,
    payload.helpType,
    payload.message.trim().slice(0, 80).toLowerCase(),
  ].join('|');
}

export function checkDuplicateSubmission(payload: ContactSubmissionPayload): boolean {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as { fingerprint?: string; timestamp?: number };
    if (!parsed.fingerprint || !parsed.timestamp) return false;
    const isSame = parsed.fingerprint === buildFingerprint(payload);
    const withinCooldown = Date.now() - parsed.timestamp < DUPLICATE_COOLDOWN_MS;
    return isSame && withinCooldown;
  } catch {
    return false;
  }
}

function recordSubmission(payload: ContactSubmissionPayload): void {
  try {
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        fingerprint: buildFingerprint(payload),
        timestamp: Date.now(),
      }),
    );
  } catch {
    // Ignorar si sessionStorage no está disponible en navegación privada estricta
  }
}

export function isEmailDeliveryConfigured(): boolean {
  const { serviceId, templateId, publicKey } = SITE_CONFIG.emailJs;
  const hasEmailJs = Boolean(serviceId && templateId && publicKey);
  const hasEndpoint = Boolean(SITE_CONFIG.contactEndpoint);
  return hasEmailJs || hasEndpoint;
}

export async function sendContactRequest(payload: ContactSubmissionPayload): Promise<void> {
  if (checkDuplicateSubmission(payload)) {
    throw new ContactDeliveryError(
      'Ya hemos registrado esta misma solicitud hace unos segundos. Espera un momento antes de volver a enviarla.',
      'DUPLICATE',
    );
  }

  const { serviceId, templateId, publicKey } = SITE_CONFIG.emailJs;
  const endpoint = SITE_CONFIG.contactEndpoint;

  if (serviceId && templateId && publicKey) {
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: SITE_CONFIG.contactEmail,
          from_name: payload.fullName.trim(),
          from_email: payload.email.trim(),
          reply_to: payload.email.trim(),
          phone: payload.phone.trim(),
          course: payload.course,
          help_type: payload.helpType,
          message: payload.message.trim(),
          submitted_at: new Date().toLocaleString('es-ES'),
        },
        { publicKey },
      );
      recordSubmission(payload);
      return;
    } catch (error) {
      console.error('Error al enviar con EmailJS:', error);
      throw new ContactDeliveryError(
        'No se pudo completar el envío en este momento. Por favor, inténtalo de nuevo en unos instantes.',
        'NETWORK_ERROR',
      );
    }
  }

  if (endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...payload,
          toEmail: SITE_CONFIG.contactEmail,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      recordSubmission(payload);
      return;
    } catch (error) {
      console.error('Error al enviar al endpoint de contacto:', error);
      throw new ContactDeliveryError(
        'Error de conexión al enviar la solicitud. Inténtalo de nuevo más tarde.',
        'NETWORK_ERROR',
      );
    }
  }

  throw new ContactDeliveryError(
    'El envío automático requiere configurar las variables públicas de EmailJS (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID y VITE_EMAILJS_PUBLIC_KEY) en el entorno de despliegue.',
    'NOT_CONFIGURED',
  );
}
