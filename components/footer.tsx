export function Footer() {
  return (
    <footer className="border-t border-line/60">
      <div className="container flex flex-col items-center gap-3 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-2 font-display text-base font-semibold text-ink">
          <span className="text-signal">◆</span>
          LS Dynamics
        </div>
        <p className="font-mono text-xs text-faint">
          © 2026 LS Dynamics. Automatización, IA y tecnología aplicada a
          resultados reales.
        </p>
      </div>
    </footer>
  );
}
