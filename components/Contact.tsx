"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL_RE, detectEmailTypo } from "@/lib/contact-validation";
import { Send, ArrowRight, Mail, AlertTriangle } from "lucide-react";


/* ── Brand icons ── */
function LinkedinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}
export function WhatsAppIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/* ── Contact links ── */
const CONTACT_LINKS = [
  {
    label: "ivanandradeuxui@gmail.com",
    href: "mailto:ivanandradeuxui@gmail.com",
    Icon: () => <Mail size={20} aria-hidden />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ivan-andrade-uxui/",
    Icon: LinkedinIcon,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/5492346683761",
    Icon: WhatsAppIcon,
  },
];

/* ── Feedback banner (Figma 210:417) — validation warning ── */
type FeedbackType = "warning";

const FEEDBACK = {
  warning: {
    bg:     "var(--feedback-warning-bg)",
    border: "var(--feedback-warning-border)",
    color:  "var(--feedback-warning-text)",
    Icon: AlertTriangle,
    title: "Campos incompletos o inválidos",
    body: "Completá tu nombre, un email válido y un mensaje antes de preparar el correo.",
  },
} as const;

export function FeedbackBanner({ type, bodyOverride }: { type: FeedbackType; bodyOverride?: string }) {
  const { bg, border, color, Icon, title, body } = FEEDBACK[type];
  return (
    <div
      id="contact-validation"
      className="flex gap-3 items-start p-4 rounded-xl border w-full"
      style={{ background: bg, borderColor: border }}
      role="alert"
      aria-live="polite"
    >
      <Icon size={20} style={{ color }} className="shrink-0 mt-[2px]" aria-hidden />
      <div className="flex flex-col gap-2 flex-1 min-w-0" style={{ color }}>
        <p className="text-[14px] font-semibold leading-5">{title}</p>
        <p className="text-[14px] leading-6 font-normal">{bodyOverride ?? body}</p>
      </div>
    </div>
  );
}

/* ── Input class helper ── */
const INPUT_BASE =
  "portfolio-control w-full px-4 text-[16px] leading-7 bg-[var(--surface-secondary)] border outline-none transition-[border-color,box-shadow] duration-[var(--motion-duration-feedback)] ease-[var(--motion-easing-default)] placeholder:text-[var(--text-placeholder)]";

export function inputCls(hasError: boolean): string {
  return hasError
    ? `${INPUT_BASE} border-[var(--feedback-error-border)] text-[var(--text-primary)]`
    : `${INPUT_BASE} border-[var(--border-default)] text-[var(--text-primary)] hover:border-[var(--border-default)] focus:border-[var(--border-interactive)] focus:shadow-[0_0_0_4px_var(--focus-ring)]`;
}

type FieldErrors = { name?: boolean; email?: boolean; message?: boolean };

/* ── Links column ── */
function LinksColumn() {
  return (
    <div className="flex flex-col gap-6 min-w-0">
      <div className="flex flex-col gap-2">
        <p className="text-[var(--text-accent)] text-[14px] font-semibold leading-5 whitespace-nowrap">
          Otros canales
        </p>
        <div className="flex flex-col gap-3">
        {CONTACT_LINKS.map(({ label, href, Icon }) => (
          <a
            key={href}
            data-spotlight
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="group flex items-center gap-2 px-4 py-3 portfolio-action bg-[var(--bg-secondary)] border border-[var(--border-default)] hover:border-[var(--border-interactive)] transition-colors no-underline"
          >
            <span className="spot-ring" aria-hidden="true"><span className="spot-light" /></span>
            <span className="text-[var(--text-accent)] shrink-0"><Icon /></span>
            <span className="text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] text-[14px] font-semibold leading-5 flex-1 min-w-0 truncate transition-colors">
              {label}
            </span>
            <ArrowRight size={16} className="text-[var(--text-secondary)] group-hover:text-[var(--text-accent)] shrink-0 transition-colors" aria-hidden />
          </a>
        ))}
        </div>
      </div>
      <div
        className="flex flex-col p-4 rounded-lg bg-[var(--bg-secondary)]"
        style={{ gap: "2px", border: "1px solid var(--surface-secondary)" }}
      >
        <p className="text-[var(--text-accent)] text-[14px] font-semibold leading-5">Zona horaria</p>
        <p className="text-[var(--text-secondary)] text-[14px] leading-6">
          Buenos Aires (UTC-3) · Disponible para reuniones remotas
        </p>
      </div>
    </div>
  );
}

export default function Contact() {
  // Hasta que React toma el formulario, un envío nativo dejaría los datos en la URL.
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  const intent = "Oportunidad laboral o colaboración profesional";
  const formRef = useRef<HTMLFormElement>(null);
  const [name, setName]       = useState("");
  const [email, setEmail]     = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors]   = useState<FieldErrors>({});
  const [banner, setBanner]   = useState<FeedbackType | null>(null);
  const [bannerBody, setBannerBody] = useState<string | undefined>(undefined);

  /* Clear individual field error on edit */
  const clearErr = (field: keyof FieldErrors) =>
    setErrors((prev) => ({ ...prev, [field]: undefined }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    /* ── Strict validation ── */
    const emailVal = email.trim();
    const validFormat = emailVal.length > 0 && EMAIL_RE.test(emailVal);
    const typoSuggestion = validFormat ? detectEmailTypo(emailVal) : null;

    const newErrors: FieldErrors = {};
    if (!name.trim())                     newErrors.name    = true;
    if (!validFormat || typoSuggestion)   newErrors.email   = true;
    if (!message.trim())                  newErrors.message = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setBanner("warning");
      if (typoSuggestion) {
        const local = emailVal.slice(0, emailVal.lastIndexOf("@") + 1);
        setBannerBody(`El email parece tener un error tipográfico. ¿Quisiste escribir ${local}${typoSuggestion}?`);
      } else {
        setBannerBody(undefined);
      }
      const firstInvalid = newErrors.name ? "#contact-name" : newErrors.email ? "#contact-email" : "#contact-message";
      formRef.current?.querySelector<HTMLElement>(firstInvalid)?.focus();
      return;
    }

    /* ── All valid: open a prefilled email in the user's mail client ── */
    setErrors({});
    setBanner(null);
    setBannerBody(undefined);
    const subject = encodeURIComponent(`${intent} — Portfolio — ${name.trim()}`);
    const body = encodeURIComponent(`Motivo: ${intent}\nNombre: ${name.trim()}\nEmail: ${emailVal}\n\nMensaje:\n${message.trim()}`);
    window.location.href = `mailto:ivanandradeuxui@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contactos"
      className="home-contact home-container"
      aria-labelledby="contact-heading"
    >
      <div className="home-section-heading">
        <p className="home-kicker">07 / Contacto</p>
        <h2 id="contact-heading" tabIndex={-1}>Empecemos por conversar.</h2>
        <p>Contame sobre el rol, el equipo o la colaboración profesional que proponés. Con ese contexto podemos evaluar el próximo paso.</p>
      </div>

      {/* ── Contact Row ── */}
      <div className="home-contact-layout">

        {/* ── LEFT COLUMN: form ── */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          aria-describedby={banner ? "contact-required contact-validation" : "contact-required"}
          className="flex flex-col gap-4 min-w-0"
        >
            {/* Nombre */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-name" className="text-[14px] font-semibold leading-5 text-[var(--text-secondary)]">
                Nombre <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Tu nombre"
                value={name}
                aria-invalid={errors.name || undefined}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                autoComplete="name"
                required
                onChange={(e) => { setName(e.target.value); clearErr("name"); }}
                className={`${inputCls(!!errors.name)} h-12 py-3`}
              />
              {errors.name && (
                <p id="contact-name-error" className="text-[12px] leading-5 text-[var(--feedback-error-text)]">
                  Ingresá tu nombre.
                </p>
              )}
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-email" className="text-[14px] font-semibold leading-5 text-[var(--text-secondary)]">
                Email <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="tu@email.com"
                value={email}
                aria-invalid={errors.email || undefined}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                autoComplete="email"
                required
                onChange={(e) => { setEmail(e.target.value); clearErr("email"); }}
                className={`${inputCls(!!errors.email)} h-12 py-3`}
              />
              {errors.email && (
                <p id="contact-email-error" className="text-[12px] leading-5 text-[var(--feedback-error-text)]">
                  Ingresá un email válido.
                </p>
              )}
            </div>

            {/* Mensaje */}
            <div className="flex flex-col gap-2">
              <label htmlFor="contact-message" className="text-[14px] font-semibold leading-5 text-[var(--text-secondary)]">
                Mensaje <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                placeholder="Contame sobre el equipo, el rol, la modalidad o la colaboración"
                value={message}
                aria-invalid={errors.message || undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                required
                onChange={(e) => { setMessage(e.target.value); clearErr("message"); }}
                className={`${inputCls(!!errors.message)} h-[96px] py-3 resize-none`}
              />
              {errors.message && (
                <p id="contact-message-error" className="text-[12px] leading-5 text-[var(--feedback-error-text)]">
                  Escribí un mensaje.
                </p>
              )}
            </div>

            {/* Validation warning — visible before submit button */}
            {banner && <FeedbackBanner type={banner} bodyOverride={bannerBody} />}

            {/* Submit */}
            <button
              type="submit"
              disabled={!ready}
              className="flex items-center gap-3 h-12 px-4 py-3 portfolio-action shrink-0 w-fit bg-[var(--brand-primary)] text-[var(--text-inverse)] text-[14px] font-semibold leading-5 hover:bg-[var(--brand-hover)] active:scale-[0.98] transition-colors"
              aria-describedby="contact-mail-helper"
            >
              <Send size={20} aria-hidden />
              Preparar correo
            </button>
            <p id="contact-mail-helper" className="max-w-md text-[12px] leading-5 text-[var(--text-tertiary)]">
              Se abrirá un borrador prellenado en tu aplicación de correo. No se envía automáticamente.
            </p>
            <p id="contact-required" className="text-[12px] leading-5 text-[var(--text-tertiary)]">* Campos obligatorios</p>
        </form>

        {/* ── RIGHT COLUMN: always visible ── */}
        <aside aria-label="Otros canales de contacto"><LinksColumn /></aside>
      </div>
    </section>
  );
}
