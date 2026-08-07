/* PsiBadge — sello PageSpeed con DATOS REALES medidos (sin inventar jamás).
   Cada cifra viene de un informe PageSpeed Insights fechado; el enlace invita a verificar.
   v3.22: rótulos en el idioma de la ruta (prop lang, server-safe). */
import { tr, type Lang } from "@/lib/i18n";

export default function PsiBadge({
  score,
  metrics,
  fecha,
  verifyUrl = "https://pagespeed.web.dev/",
  cats,
  lang = "es",
}: {
  score: number;
  metrics?: { label: string; value: string }[];
  fecha: string;
  verifyUrl?: string;
  cats?: { label: string; score: number }[];
  lang?: Lang;
}) {
  const R = 44;
  const C = 2 * Math.PI * R;
  return (
    <div className="flex flex-col items-start gap-10 md:flex-row md:items-center md:gap-14">
      {/* anillo de puntuación */}
      <div className="relative h-[120px] w-[120px] shrink-0">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle cx="50" cy="50" r={R} fill="none" stroke="currentColor" strokeOpacity="0.12" strokeWidth="7" />
          <circle
            cx="50" cy="50" r={R} fill="none" stroke="#16a34a" strokeWidth="7"
            strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - score / 100)}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-sans text-4xl font-medium text-ink">
          {score}
        </span>
      </div>

      {/* métricas de laboratorio — solo si el informe las trae */}
      <div className="grid flex-1 grid-cols-2 gap-x-10 gap-y-5 md:grid-cols-3">
        {metrics?.map((m) => (
          <div key={m.label}>
            <p className="lbl text-mute">{m.label}</p>
            <p className="mt-1.5 font-sans text-xl font-medium text-ink">{m.value}</p>
          </div>
        ))}
        <div className="col-span-2 md:col-span-3">
          {cats && (
            <p className="mb-3 flex flex-wrap gap-2">
              {cats.map((c) => (
                <span key={c.label} className="lbl rounded-full border border-ink/24 px-3 py-1.5 text-mute">
                  {c.label} <span className="text-[#15803d]">{c.score}</span>
                </span>
              ))}
            </p>
          )}
          <p className="font-mono text-[12.5px] leading-relaxed text-mute">
            {tr(lang,
              `Velocidad en móvil, medida con la herramienta pública de Google el ${fecha}.`,
              `Velocitat en mòbil, mesurada amb l'eina pública de Google el ${fecha}.`,
              `Mobile speed, measured with Google's public tool on ${fecha}.`,
              `Velocità su mobile, misurata con lo strumento pubblico di Google il ${fecha}.`,
              `Tempo auf dem Handy, gemessen mit Googles öffentlichem Werkzeug am ${fecha}.`,
              `Vitesse sur mobile, mesurée avec l'outil public de Google le ${fecha}.`)}{" "}
            <a
              href={verifyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-colors hover:text-ink"
            >
              {tr(lang, "Compruébalo tú ↗", "Comprova-ho tu ↗", "Check it yourself ↗", "Verificalo tu ↗", "Prüf es selbst ↗", "Vérifie-le toi-même ↗")}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
