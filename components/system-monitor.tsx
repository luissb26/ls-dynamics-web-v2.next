"use client";

import { useEffect, useState } from "react";
import { Check, Loader2 } from "lucide-react";

const LOG_ENTRIES = [
  "Leyendo XML fuente...",
  "Carta generada ✓",
  "Consultando RUC en centrales de riesgo...",
  "Informe de exposición consolidado ✓",
  "Bot respondiendo consulta de cliente ✓",
  "Sincronizando integración interna...",
  "Reporte listo para envío ✓",
];

const METRICS = [
  { value: "24/7", label: "Respuesta al cliente" },
  { value: "−63%", label: "Costos operativos" },
  { value: "A medida", label: "No herramientas genéricas" },
];

export function SystemMonitor() {
  const [visibleLines, setVisibleLines] = useState<number[]>([0]);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTick((t) => t + 1);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setVisibleLines((prev) => {
      const next = [...prev, tick % LOG_ENTRIES.length];
      return next.slice(-5);
    });
  }, [tick]);

  return (
    <div className="relative w-full max-w-md">
      {/* ambient glow */}
      <div className="absolute -inset-4 -z-10 rounded-2xl bg-signal/10 blur-2xl" />

      <div className="overflow-hidden rounded-xl border border-line bg-panel/90 backdrop-blur-sm glow-border">
        {/* title bar */}
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-result/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-signal-soft/70" />
          </div>
          <span className="font-mono text-[11px] text-faint">operacion.ls</span>
        </div>

        {/* live log */}
        <div className="h-[168px] space-y-2 overflow-hidden px-4 py-4 font-mono text-[12px]">
          {visibleLines.map((lineIdx, i) => {
            const isLast = i === visibleLines.length - 1;
            const text = LOG_ENTRIES[lineIdx];
            const isDone = text.includes("✓");
            return (
              <div
                key={`${lineIdx}-${i}-${tick}`}
                className={`flex items-center gap-2 transition-opacity duration-500 ${
                  isLast ? "text-ink opacity-100" : "text-faint opacity-50"
                }`}
              >
                {isDone ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-signal" />
                ) : (
                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-signal-soft" />
                )}
                <span className="truncate">{text.replace(" ✓", "")}</span>
              </div>
            );
          })}
        </div>

        {/* metrics readout */}
        <div className="grid grid-cols-3 divide-x divide-line border-t border-line">
          {METRICS.map((metric) => (
            <div key={metric.label} className="px-3 py-4 text-center">
              <div className="font-display text-lg font-semibold text-result">
                {metric.value}
              </div>
              <div className="mt-1 font-mono text-[9px] uppercase tracking-wide text-faint leading-tight">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
