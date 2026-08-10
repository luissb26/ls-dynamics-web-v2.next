"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SystemMonitor } from "@/components/system-monitor";
import { ContactForm } from "@/components/contact-form";

export function Hero() {
  const scrollTo = (href: string) =>
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative overflow-hidden bg-grid-fade pt-16 pb-24 md:pt-24 md:pb-32">
      <div className="container">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left: message + signature monitor */}
          <div className="animate-fade-up">
            <Badge>Socio tecnológico estratégico</Badge>

            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
              Responde más rápido.
              <br />
              Gasta menos.
              <br />
              <span className="text-gradient">Vende mejor.</span>
            </h1>

            <p className="mt-6 max-w-lg font-body text-base leading-relaxed text-muted sm:text-lg">
              Diseñamos la automatización, IA y tecnología exacta que tu
              empresa necesita —desde un bot hasta una campaña completa— para
              eliminar el trabajo manual repetitivo y multiplicar resultados
              reales.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" onClick={() => scrollTo("#contacto")}>
                Hablemos de tu negocio →
              </Button>
              <Button size="lg" variant="secondary" onClick={() => scrollTo("#servicios")}>
                Ver servicios
              </Button>
            </div>

            <div className="mt-14 hidden lg:block">
              <SystemMonitor />
            </div>
          </div>

          {/* Right: contact form (primary conversion point) */}
          <div id="contacto-hero" className="animate-fade-up [animation-delay:150ms] opacity-0 [animation-fill-mode:forwards]">
            <ContactForm />
          </div>

          {/* Monitor for mobile, shown below form */}
          <div className="lg:hidden">
            <SystemMonitor />
          </div>
        </div>
      </div>
    </section>
  );
}
