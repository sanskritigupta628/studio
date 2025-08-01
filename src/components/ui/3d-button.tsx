"use client";

import { cn } from "@/lib/utils";
import React from "react";

interface ThreeDButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

export const ThreeDButton = ({ children, className, ...props }: ThreeDButtonProps) => {
  return (
    <button
      className={cn(
        "group relative rounded-xl transition-transform duration-150",
        "active:translate-y-[4px] active:scale-95",
        className
      )}
      {...props}
    >
      <span className="block rounded-xl bg-primary px-6 py-3 text-lg font-bold uppercase text-primary-foreground transform-gpu border-2 border-primary-darker transition-transform duration-150 ease-out group-hover:-translate-y-[4px] md:px-8 md:py-4 md:text-2xl">
        {children}
      </span>
      <span className="absolute inset-0 rounded-xl border-2 border-primary-darker bg-primary-darker -z-10 transform-gpu translate-y-[4px]"></span>
    </button>
  );
};

export default ThreeDButton;
