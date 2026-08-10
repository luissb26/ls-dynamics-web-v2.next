import { Badge } from "@/components/ui/badge";

const reasons = [
  {
    title: "Socio, no proveedor.",
    text: "Nos involucramos en el resultado de tu negocio, no solo en entregar un producto.",
  },
  {
    title: "Tecnología aplicada, no moda.",
    text: "Usamos IA y automatización donde realmente mueven una métrica de negocio.",
  },
  {
    title: "A la medida de cada cliente.",
    text: "Desde un bot simple hasta una campaña completa, según lo que tu operación necesita hoy.",
  },
  {
    title: "Soluciones para cada presupuesto.",
    text: "No trabajamos con un paquete único: diseñamos la propuesta según lo que tu empresa puede invertir hoy, y la escalamos cuando estés listo para el siguiente paso.",
  },
];

export function WhyUs() {
  return (
    <section id="nosotros" className="section-padding border-t border-line/60 bg-panel/30">
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <Badge>Por qué LS Dynamics</Badge>
            <p className="mt-6 font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-3xl">
              <span className="text-gradient">
                No vendemos herramientas genéricas.
              </span>{" "}
              Diagnosticamos tu operación y aplicamos la tecnología exacta
              para que cada sol invertido se traduzca en resultado medible.
            </p>
          </div>

          <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason.title} className="bg-panel p-6">
                <h3 className="font-display text-base font-semibold text-ink">
                  {reason.title}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                  {reason.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
