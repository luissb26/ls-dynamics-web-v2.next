import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Workflow, MessageSquareText, Megaphone, Plug } from "lucide-react";

const services = [
  {
    icon: Workflow,
    title: "Automatización de procesos",
    text: "Flujos internos que hoy hace una persona a mano, funcionando solos.",
  },
  {
    icon: MessageSquareText,
    title: "Bots e IA conversacional",
    text: "Atención y ventas por chat, disponibles todo el día, todos los días.",
  },
  {
    icon: Megaphone,
    title: "Campañas con IA",
    text: "Publicidad diseñada para convertir, medida con datos desde el día uno.",
  },
  {
    icon: Plug,
    title: "Integraciones a medida",
    text: "Conectamos tus herramientas actuales para que trabajen como un solo sistema.",
  },
];

export function Services() {
  return (
    <section id="servicios" className="section-padding border-t border-line/60">
      <div className="container">
        <div className="mx-auto max-w-2xl text-center">
          <Badge>Servicios</Badge>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            La solución exacta, no un paquete genérico
          </h2>
          <p className="mt-4 font-body text-muted">
            Adaptamos la tecnología a la necesidad real de cada cliente.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group p-6 transition-colors hover:border-signal/40 md:p-7"
            >
              <service.icon
                className="h-6 w-6 text-signal transition-transform group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-muted">
                {service.text}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
