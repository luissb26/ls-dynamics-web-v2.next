import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-signal/30 bg-signal/5 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.15em] text-signal",
        className
      )}
      {...props}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-signal animate-blink" />
      {children}
    </span>
  );
}

export { Badge };
