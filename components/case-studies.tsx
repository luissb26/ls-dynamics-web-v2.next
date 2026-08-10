"use client";

import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const cases = [
  {
    statValue: 95,
    statSuffix: "%",
    statLabel: "menos tiempo en el proceso",
    title: "Generación automática de cartas",
    before:
      "El equipo redactaba las cartas a mano, una por una, revisando manualmente cada documento para completar los datos correctos.",
    after:
      "Automatizamos todo el flujo: el sistema lee la información fuente directamente desde XML y genera la carta lista para enviar, sin intervención manual.",
    tech: ["Python", "Selenium", "Lectura automática de XML"],
  },
  {
    statText: "RUC → Reporte",
    statLabel: "consulta y consolidación sin intervención manual",
    title: "Consulta automatizada a centrales de riesgo",
    before:
      "El equipo ingresaba manualmente el RUC de cada cliente a las centrales de riesgo, descargaba los informes uno por uno y consolidaba a mano la exposición de cada cliente.",
    after:
      "Desarrollamos un bot en Python que ingresa el RUC automáticamente, extrae la información de cada informe y entrega un reporte consolidado con el nivel de exposición de todos los clientes de la lista.",
    tech: ["Python", "Automatización RPA", "Consolidación automática de reportes"],
  },
];

/** Animates a number from 0 up to `target` once the element scrolls into view. */
function useCountUp(target: number, durationMs = 1400) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasRun.current) {
            hasRun.current = true;
            const start = performance.now();

            const tick = (now: number) => {
              const progress = Math.min((now - start) / durationMs, 1);
              // ease-out for a natural "settling" feel
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(eased * target));
              if (progress < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return { value, ref };
}

function StatDisplay({
  statValue,
  statSuffix,
  statText,
}: {
  statValue?: number;
  statSuffix?: string;
  statText?: string;
}) {
  const { value, ref } = useCountUp(statValue ?? 0);

  if (statText) {
    return (
      <div className="font-display text-3xl font-semibold text-result sm:text-4xl">
        {statText}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="font-display text-3xl font-semibold tabular-nums text-result sm:text-4xl"
    >
      {value}
      {statSuffix}
    </div>
  );
}

export function CaseStudies() {
  return (
    <section id="casos" className="section-padding border-t border-line/60">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Caso de éxito</Badge>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            De un proceso 100% manual a 95% menos tiempo
          </h2>
          <p className="mt-4 font-body text-muted">
            Así ayudamos a una financiera peruana a eliminar uno de los
            procesos más lentos y repetitivos de su operación.
          </p>
          <p className="mt-2 font-body text-sm text-signal">
            Ambas mejoras apuntaron directo a lo mismo: reducir el tiempo de
            gestión de las operaciones de sus clientes B2B.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {cases.map((item) => (
            <Card key={item.title} className="flex flex-col p-6 md:p-8">
              <StatDisplay
                statValue={item.statValue}
                statSuffix={item.statSuffix}
                statText={item.statText}
              />
              <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-faint">
                {item.statLabel}
              </div>

              <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                {item.title}
              </h3>

              <div className="mt-5 space-y-4 text-sm font-body leading-relaxed">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wide text-faint">
                    Antes
                  </div>
                  <p className="mt-1 text-muted">{item.before}</p>
                </div>
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wide text-signal">
                    Con LS Dynamics
                  </div>
                  <p className="mt-1 text-ink">{item.after}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {item.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-line bg-panel2 px-2.5 py-1 font-mono text-[11px] text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
