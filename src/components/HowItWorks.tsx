import { useEffect } from 'react';

interface Props {
  open: boolean;
  onClose: () => void;
}

interface Card {
  emoji: string;
  title: string;
  body: string;
  bullets?: string[];
}

const FREE_CARDS: Card[] = [
  {
    emoji: '🌉',
    title: 'El Guardián Universal',
    body:
      'Los agentes de IA navegan por internet a velocidad luz, pero a veces actúan sin ' +
      'supervisión. Truslay actúa como un traductor de confianza: permite que tu agente ' +
      'trabaje rápido, pero se detiene para preguntarte cuando algo importante sucede ' +
      '(como un gasto, una compra o una publicidad oculta).',
  },
  {
    emoji: '🌐',
    title: 'Para Sitios Web',
    body:
      'Si eres dueño de un sitio web, Truslay te ayuda a filtrar a los bots maliciosos ' +
      'que intentan robar contenido o saturar tus formularios.',
    bullets: [
      'Formularios limpios: Detectamos y bloqueamos envíos automáticos de bots.',
      'Contenido seguro: Aseguramos que los agentes que leen tu sitio respeten tus ' +
        'reglas de privacidad y uso.',
    ],
  },
  {
    emoji: '🤖',
    title: 'Para tu Agente Personal',
    body: 'Si usas agentes de IA para trabajar, Truslay los protege de los peligros de la web:',
    bullets: [
      'Control de Gastos: Evitamos que tu agente gaste más créditos o dinero del que ' +
        'tú autorizaste.',
      "Detección de Publicidad Oculta: Identificamos cuando un sitio web intenta " +
        "'sobornar' a tu agente con contenido patrocinado disfrazado.",
      'Transparencia de Marca: Te mostramos qué marcas intentan influir en las ' +
        'respuestas de tu IA, para que tú decidas si quieres verlas o ignorarlas.',
    ],
  },
];

const PAID_CARDS: Card[] = [
  {
    emoji: '🤖',
    title: 'Tu Agente Personal con Respaldo Inmutable',
    body:
      'Cada decisión que tomas queda registrada como una prueba verificable e inalterable. ' +
      'Nadie puede negar lo que aprobaste. Ideal para disputas, auditorías internas o ' +
      'simplemente tener la tranquilidad de un respaldo permanente.',
  },
  {
    emoji: '🌐',
    title: 'Tu Sitio Web con Certificación de Cumplimiento',
    body:
      'Demuestra a clientes, socios y reguladores que tu sitio cumple con normas ' +
      'internacionales de seguridad y privacidad (SOX, GDPR, Dubai AI Sandbox). Obtén un ' +
      'certificado verificable que puedes mostrar en tu sitio web.',
  },
  {
    emoji: '🏢',
    title: 'Agentes Empresariales',
    body: 'Para empresas que operan múltiples agentes de IA:',
    bullets: [
      'Coordinación: Gestiona cientos de agentes trabajando en paralelo sin perder el control.',
      'Permisos por Rol: Define quién (o qué agente) puede hacer qué. Un agente de compras ' +
        'no puede tocar código; un agente de código no puede aprobar pagos.',
      'Auditoría en Tiempo Real: Tu equipo de compliance puede ver en vivo qué están ' +
        'haciendo todos los agentes.',
      'Integración con tus Sistemas: Conecta Truslay con tus herramientas de seguridad ' +
        'existentes (SIEM, Splunk, Datadog).',
    ],
  },
];

function Step({ index, card, paid }: { index: number; card: Card; paid?: boolean }) {
  return (
    <li
      className={`rounded-lg border p-3 sm:p-4 ${
        paid ? 'border-accent/20 bg-[#0d1230]' : 'border-white/10 bg-panel'
      }`}
    >
      <div className="flex items-start gap-2.5 sm:gap-3">
        <span
          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-semibold ${
            paid
              ? 'border-accent/30 bg-accent/10 text-accent'
              : 'border-white/10 bg-white/5 text-muted'
          }`}
        >
          {index}
        </span>
        <div className="min-w-0">
          <h4 className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
            <span aria-hidden>{card.emoji}</span>
            {card.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-muted">{card.body}</p>
          {card.bullets && (
            <ul className="mt-2 space-y-1.5">
              {card.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-muted">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/70" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </li>
  );
}

export function HowItWorks({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-title"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-navy"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
          <div>
            <h2 id="how-title" className="text-lg font-semibold text-white">
              ❓ Cómo funciona Truslay
            </h2>
            <p className="mt-1 text-xs text-muted">
              Primero lo que ya tienes gratis. Después, lo que llega con el upgrade.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-md border border-white/10 px-2.5 py-1 text-lg leading-none text-muted transition-colors hover:border-accent/40 hover:text-accent"
          >
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <section aria-labelledby="free-title">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h3 id="free-title" className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
                🆓 Lo que tienes ahora (Gratis)
              </h3>
              <span className="rounded-full border border-success/30 bg-success/10 px-2 py-0.5 text-[11px] font-medium text-success">
                Activo
              </span>
            </div>
            <ol className="space-y-3">
              {FREE_CARDS.map((card, index) => (
                <Step key={card.title} index={index + 1} card={card} />
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="paid-title"
            className="relative mt-8 rounded-xl border border-accent/30 bg-[#0d1230] p-3 shadow-[0_0_40px_-12px_rgba(0,229,255,0.45)] sm:p-4"
          >
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <h3
                id="paid-title"
                className="text-sm font-semibold uppercase tracking-[0.14em] text-white"
              >
                🔒 Con el upgrade a Firewall (Próximamente)
              </h3>
              <span className="rounded-full border border-warning/30 bg-warning/10 px-2 py-0.5 text-[11px] font-medium text-warning">
                En preparación
              </span>
            </div>
            <p className="mb-4 text-xs leading-relaxed text-muted">
              El mismo Truslay que ya usas, con respaldo permanente y control para equipos.
            </p>
            <ol className="space-y-3">
              {PAID_CARDS.map((card, index) => (
                <Step key={card.title} index={index + 4} card={card} paid />
              ))}
            </ol>

            <div className="mt-5 rounded-lg border border-accent/40 bg-gradient-to-br from-accent/15 via-transparent to-transparent p-4">
              <h4 className="text-base font-semibold text-white">
                🔒 ¿Listo para el siguiente nivel?
              </h4>
              <p className="mt-1 text-sm text-muted">
                La bandeja sigue gratis. El Console añade el respaldo y el control para tu equipo.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <a
                  href="https://console.truslay.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-accent/50 bg-accent/15 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/25"
                >
                  Upgrade to Firewall →
                </a>
                <span className="inline-flex items-center gap-2 rounded-full border border-warning/30 bg-warning/10 px-3 py-1 text-xs font-medium text-warning">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-warning opacity-60" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-warning" />
                  </span>
                  Coming Soon — Audit in Progress
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
