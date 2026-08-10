import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

const rows = [
  { before: "Tareas manuales y repetitivas", after: "Procesos funcionando solos" },
  { before: "Respuesta lenta al cliente", after: "Respuesta instantánea, 24/7" },
  { before: "Costos operativos altos", after: "Costos operativos reducidos" },
];

export function Transformation() {
  return (
    <section className="section-padding border-t border-line/60">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Cómo transformamos tu operación</Badge>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            De tarea manual a negocio que responde solo
          </h2>
          <p className="mt-4 font-body text-muted">
            Así se ve el cambio cuando aplicamos la automatización correcta a
            tu empresa.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl overflow-hidden rounded-xl border border-line">
          {/* column headers */}
          <div className="grid grid-cols-[1fr_auto_1fr] items-center bg-panel/60 font-mono text-[11px] uppercase tracking-widest">
            <div className="px-5 py-3 text-faint">Hoy</div>
            <div className="px-3 py-3" />
            <div className="px-5 py-3 text-signal">Con LS Dynamics</div>
          </div>

          {rows.map((row, i) => (
            <div
              key={row.before}
              className={`grid grid-cols-[1fr_auto_1fr] items-center ${
                i !== 0 ? "border-t border-line/60" : ""
              }`}
            >
              <div className="px-5 py-5 font-body text-sm text-muted sm:text-base">
                {row.before}
              </div>
              <div className="flex items-center justify-center px-3">
                <ArrowRight className="h-4 w-4 text-signal" />
              </div>
              <div className="bg-signal/5 px-5 py-5 font-body text-sm font-medium text-ink sm:text-base">
                {row.after}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
