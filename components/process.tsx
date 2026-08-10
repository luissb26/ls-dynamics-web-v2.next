"use client";

import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/reveal";

const steps = [
  {
    n: "01",
    title: "Diagnóstico",
    text: "Entendemos tu operación real: dónde se pierde tiempo, dónde se pierde dinero y dónde se pierden clientes.",
  },
  {
    n: "02",
    title: "Diseño a medida",
    text: "Elegimos la solución exacta para tu caso: un bot, una automatización interna, una campaña o una integración.",
  },
  {
    n: "03",
    title: "Implementación",
    text: "Construimos e integramos la tecnología directamente en tu flujo de trabajo actual, sin fricción para tu equipo.",
  },
  {
    n: "04",
    title: "Resultados",
    text: "Medimos impacto en velocidad de respuesta, costos y ventas — y ajustamos con datos reales, no suposiciones.",
  },
];

export function Process() {
  return (
    <section id="proceso" className="section-padding border-t border-line/60">
      <div className="container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Badge>Cómo trabajamos</Badge>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Un proceso claro, hecho a la medida de tu operación
          </h2>
          <p className="mt-4 font-body text-muted">
            No aplicamos una plantilla. Diagnosticamos primero y construimos
            después.
          </p>
        </Reveal>

        <div className="relative mx-auto mt-16 max-w-3xl">
          {/* vertical connecting line */}
          <div className="absolute left-[27px] top-2 bottom-2 hidden w-px bg-gradient-to-b from-signal/50 via-line to-transparent sm:block" />

          <div className="space-y-10">
            {steps.map((step, i) => (
              <Reveal key={step.n} delayMs={i * 150} className="relative flex gap-6">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-signal/30 bg-panel font-mono text-sm font-medium text-signal">
                  {step.n}
                </div>
                <div className="pt-3">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 max-w-xl font-body text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
