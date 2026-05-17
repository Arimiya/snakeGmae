"use client";

import { motion } from "framer-motion";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: Props) {
  const variants = {
    primary:
      "bg-gradient-to-r from-cyan-500 to-emerald-500 text-gray-900 font-semibold shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40",
    secondary:
      "border border-white/20 bg-white/5 text-white hover:bg-white/10",
    ghost: "text-gray-400 hover:text-white hover:bg-white/5",
  };

  return (
    <motion.div
      className="w-full"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <button
        type="button"
        className={`w-full rounded-xl px-6 py-3 text-sm transition-colors disabled:opacity-50 ${variants[variant]} ${className}`}
        {...props}
      >
        {children}
      </button>
    </motion.div>
  );
}
