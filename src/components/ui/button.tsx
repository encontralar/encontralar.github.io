import React from "react";
import clsx from "clsx";

export type ButtonVariant = "primary" | "secondary" | "gold" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const buttonVariants: Record<ButtonVariant, string> = {
  primary: "bg-noite text-white hover:bg-noite-700 shadow-sm",
  secondary: "bg-acai-600 text-white hover:bg-acai-700 shadow-sm",
  gold: "bg-ouro-400 text-noite hover:bg-ouro-500 shadow-sm",
  outline: "border border-acai-200 text-acai-800 hover:bg-acai-50",
  ghost: "text-cinza hover:bg-acai-50 hover:text-acai-800",
};

export const buttonSizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-lg gap-1.5 font-semibold",
  md: "px-4 py-2.5 text-sm rounded-xl gap-2 font-semibold",
  lg: "px-6 py-3.5 text-base rounded-xl gap-2.5 font-bold",
};

export const buttonBase =
  "inline-flex items-center justify-center transition-all duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed select-none";

export function Button({
  variant = "primary",
  size = "md",
  leftIcon,
  rightIcon,
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(buttonBase, buttonVariants[variant], buttonSizes[size], fullWidth && "w-full", className)}
      {...props}
    >
      {leftIcon && <span className="flex items-center shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="flex items-center shrink-0">{rightIcon}</span>}
    </button>
  );
}
