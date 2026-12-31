import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  glass?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, glass = false, ...props }, ref) => {
    const baseStyles = glass
      ? "bg-white/60 backdrop-blur-xl border-white/20 dark:bg-slate-900/60 dark:border-white/10"
      : "bg-white border-slate-200 dark:bg-slate-950 dark:border-slate-800";

    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border px-4 py-2 text-sm",
          "ring-offset-white transition-all duration-200",
          "placeholder:text-slate-400 dark:placeholder:text-slate-500",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/50 focus-visible:ring-offset-0 focus-visible:border-primary-500",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "file:border-0 file:bg-transparent file:text-sm file:font-medium",
          baseStyles,
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
