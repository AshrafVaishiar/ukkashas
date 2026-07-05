import { ButtonHTMLAttributes } from "react";
import { cn } from "../utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
}

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-[var(--gold)] text-black hover:opacity-90",

    secondary:
      "border border-[var(--gold)] text-[var(--gold)] hover:bg-[var(--gold)] hover:text-black",

    ghost: "text-[var(--gold)] hover:bg-white/5",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 rounded-full px-8 py-4 bg-[var(--gold)] text-black font-semibold transition-all hover:scale-105 hover:shadow-2xl",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
