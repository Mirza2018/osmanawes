import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-[0_3px_0_rgba(22,36,85,0.12)] hover:bg-[#66A9FA]",
  secondary: "bg-white text-title border border-line hover:bg-[#F8FAFC]",
  outline: "border border-inputline bg-white text-title hover:bg-[#F8FAFC]",
  ghost: "bg-transparent text-muted hover:text-title",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-10 px-5 text-[14px]",
  md: "h-12 px-7 text-[16px]",
  lg: "h-14 px-9 text-[20px]",
};

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export function buttonClasses({
  className,
  size = "md",
  variant = "primary",
}: {
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-[10px] font-semibold transition focus:outline-none focus:ring-4 focus:ring-primary/25 disabled:pointer-events-none disabled:opacity-60",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );
}

export function Button({
  className,
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button className={buttonClasses({ className, size, variant })} {...props} />
  );
}

