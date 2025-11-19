"use client";

import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "outline-white";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  ...props
}: ButtonProps) {
  const baseStyles = "font-semibold rounded-full transition-all duration-300 inline-flex items-center justify-center";
  
  const variants = {
    primary: "bg-gradient-primary text-white hover:shadow-lg hover:scale-105",
    secondary: "bg-white text-indigo-600 hover:bg-gray-50 hover:shadow-lg",
    outline: "border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50",
    "outline-white": "border-2 border-white text-white hover:bg-white/10",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={'${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}'}
      {...props}
    >
      {children}
    </button>
  );
}