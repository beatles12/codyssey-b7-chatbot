import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg px-5 py-2.5 text-sm font-bold disabled:opacity-40",
        variant === "primary" && "bg-primary text-white",
        variant === "secondary" && "border border-foreground text-foreground",
        className,
      )}
      {...props}
    />
  );
}
