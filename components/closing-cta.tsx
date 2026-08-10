"use client";

import { Button } from "@/components/ui/button";

export function ClosingCta() {
  const scrollToForm = () =>
    document
      .querySelector("#contacto-hero")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section id="contacto" className="section-padding border-t border-line/60">
      <div className="container">
        <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-panel/60 px-8 py-14 text-center glow-border">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Cuéntanos qué te está costando tiempo o dinero
          </h2>
          <p className="mt-4 font-body text-muted">
            Déjanos tus datos y te contactamos para ver cómo aplicar
            automatización e IA a tu negocio.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" onClick={scrollToForm}>
              Llenar formulario ↑
            </Button>
            <a
              href="mailto:lsaavedra@innova-ls.com"
              className="font-mono text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-signal"
            >
              O escríbenos directo: lsaavedra@innova-ls.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
