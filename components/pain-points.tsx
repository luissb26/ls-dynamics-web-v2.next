import { Zap, TrendingDown, Target } from "lucide-react";

const points = [
  {
    icon: Zap,
    title: "Responde más rápido",
    text: "Bots y automatizaciones que atienden a tus clientes sin filas de espera, a cualquier hora.",
  },
  {
    icon: TrendingDown,
    title: "Gasta menos",
    text: "Eliminamos tareas manuales repetitivas y reducimos costos operativos con tecnología aplicada, no con más personal.",
  },
  {
    icon: Target,
    title: "Vende mejor",
    text: "Campañas y sistemas diseñados para convertir clientes reales, no solo para verse bien.",
  },
];

export function PainPoints() {
  return (
    <section className="border-t border-line/60 bg-panel/30">
      <div className="container">
        <div className="grid divide-y divide-line/60 md:grid-cols-3 md:divide-x md:divide-y-0">
          {points.map((point) => (
            <div key={point.title} className="flex flex-col gap-4 px-2 py-12 md:px-8">
              <point.icon className="h-6 w-6 text-signal" strokeWidth={1.75} />
              <h3 className="font-display text-lg font-semibold text-ink">
                {point.title}
              </h3>
              <p className="font-body text-sm leading-relaxed text-muted">
                {point.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
