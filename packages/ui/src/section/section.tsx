import { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section className={cn("w-full", className)} {...props}>
      {children}
    </section>
  );
}
