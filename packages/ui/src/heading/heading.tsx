import { HTMLAttributes, ReactNode } from "react";
import { cn } from "../utils";

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
}

export function Heading({
  as: Component = "h2",
  className,
  children,
  ...props
}: HeadingProps) {
  return (
    <Component className={cn("text-2xl font-semibold tracking-wide", className)} {...props}>
      {children}
    </Component>
  );
}
