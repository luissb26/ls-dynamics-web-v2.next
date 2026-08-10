import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, error, ...props }, ref) => {
    return (
      <div className="w-full">
        <input
          type={type}
          className={cn(
            "flex h-11 w-full rounded-md border bg-panel2 px-4 py-2 text-sm text-ink font-body placeholder:text-faint transition-colors",
            "focus-visible:outline-none focus-visible:border-signal focus-visible:ring-1 focus-visible:ring-signal/40",
            error ? "border-result" : "border-line",
            className
          )}
          ref={ref}
          {...props}
        />
        {error ? (
          <p className="mt-1.5 text-xs font-mono text-result">{error}</p>
        ) : null}
      </div>
    );
  }
);
Input.displayName = "Input";

export { Input };
