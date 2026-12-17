import * as React from "react";
import { cn } from "@/lib/utils";

export function Badge({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "font-sans text-xs font-medium uppercase tracking-wider text-accent",
        className,
      )}
      {...props}
    />
  );
}
