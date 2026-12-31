"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GlassProps extends React.HTMLAttributes<HTMLDivElement> {
  intensity?: "light" | "medium" | "heavy";
}

const Glass = React.forwardRef<HTMLDivElement, GlassProps>(
  ({ className, intensity = "medium", children, ...props }, ref) => {
    const intensityStyles = {
      light: "bg-white/40 backdrop-blur-md",
      medium: "bg-white/60 backdrop-blur-xl saturate-150",
      heavy: "bg-white/80 backdrop-blur-2xl saturate-180",
    };

    return (
      <div
        ref={ref}
        className={cn(
          intensityStyles[intensity],
          "border border-white/20 shadow-lg shadow-black/5",
          "dark:bg-slate-900/60 dark:border-white/10",
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);
Glass.displayName = "Glass";

export { Glass };
