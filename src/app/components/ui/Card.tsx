"use client";

import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = "", hover = false }: CardProps) {
  const hoverClass = hover ? "hover:shadow-xl hover:-translate-y-1" : "";
  
  return (
    <div className={'bg-white rounded-2xl shadow-md transition-all duration-300 ${hoverClass} ${className}'}>
      {children}
    </div>
  );
}