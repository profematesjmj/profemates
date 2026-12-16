# Configuración del correo (EmailJS) y publicación web — ProfematesJMJ

Esta guía explica paso a paso cómo activar el envío real de solicitudes del formulario a **profematesjmj@gmail.com**, configurar el botón de WhatsApp y publicar la web en **Vercel** o **GitHub Pages**.

---

## 1. Activar el envío real de formularios con EmailJS

El proyecto utiliza **EmailJS (`@emailjs/browser`)** para que el formulario envíe correos directamente desde la web sin necesidad de mantener un servidor propio ni exponer credenciales privadas.

### Paso 1: Crear cuenta y conectar Gmail
1. Entra en [https://www.emailjs.com/](https://www.emailjs.com/) y crea una cuenta gratuita.
2. Ve a **Email Services** → **Add New Service** → selecciona **Gmail**.
3. Inicia sesión con la cuenta **profematesjmj@gmail.com** y autoriza el acceso.
4. Copia el **Service ID** generado (ejemplo: `service_xxxxxxx`).

### Paso 2: Crear la plantilla de correo (Template)
1. En EmailJS, ve a **Email Templates** → **Create New Template**.
2. Configura **To Email** como `profematesjmj@gmail.com` y **Reply To** como `{{reply_to}}`.
3. En el asunto (**Subject**), puedes poner:
   `Nueva solicitud web ProfematesJMJ — {{from_name}} ({{course}})`
4. En el cuerpo del mensaje (**Content**), pega estas variables exactas que envía el formulario:

```text
Nueva solicitud de información desde la web ProfematesJMJ

Nombre y apellidos: {{from_name}}
Email: {{from_email}}
Teléfono / WhatsApp: {{phone}}
Curso del alumno: {{course}}
Tipo de ayuda: {{help_type}}
Fecha de envío: {{submitted_at}}

Mensaje:
{{message}}
```

5. Guarda la plantilla y copia el **Template ID** (ejemplo: `template_xxxxxxx`).

### Paso 3: Obtener la Public Key
1. Ve a **Account** → **General** en el panel de EmailJS.
2. Copia tu **Public Key** (ejemplo: `xxxxxxxxxxxxxxx`).

---

## 2. Configurar las variables de entorno

En local (archivo `.env` en la raíz del proyecto) o en el panel de tu plataforma de hosting, añade:

```env
VITE_EMAILJS_SERVICE_ID="tu_service_id"
VITE_EMAILJS_TEMPLATE_ID="tu_template_id"
VITE_EMAILJS_PUBLIC_KEY="tu_public_key"
VITE_WHATSAPP_NUMBER="34600000000"
```

> **Nota sobre WhatsApp:** escribe tu número con el prefijo internacional (`34` para España) sin el símbolo `+` ni espacios.

---

## 3. Cómo publicar la web

### Opción A: Vercel (Recomendada)
1. Sube el código a un repositorio de GitHub.
2. Entra en [https://vercel.com](https://vercel.com) → **Add New Project** → importa el repositorio.
3. En **Build & Output Settings**, Vercel detectará automáticamente Vite (`npm run build`, carpeta `dist`).
4. En **Environment Variables**, añade las 4 variables (`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, `VITE_EMAILJS_PUBLIC_KEY`, `VITE_WHATSAPP_NUMBER`).
5. Pulsa **Deploy**.

### Opción B: GitHub Pages
1. Si publicas bajo una ruta como `https://usuario.github.io/nombre-repo/`, define `VITE_BASE_PATH="/nombre-repo/"` al ejecutar `npm run build` (en GitHub Actions, pasa las variables `VITE_EMAILJS_*` y `VITE_WHATSAPP_NUMBER` desde *Repository Secrets*).
2. Sube el contenido generado de la carpeta `dist/` a la rama `gh-pages` o usa el workflow oficial de Vite para GitHub Pages.

---

## 4. Cómo añadir testimonios o tarifas reales en el futuro

Edita el archivo `src/config/siteConfig.ts`:
- Añade reseñas reales de familias en el array `testimonials`.
- Añade tus modalidades y precios reales en el array `pricingPlans`.
