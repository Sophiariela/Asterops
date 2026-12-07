"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/**
 * Entrada em cena — fade + deslocamento curto.
 *
 * Respeita `prefers-reduced-motion`: quem pediu menos movimento recebe o
 * mesmo conteúdo sem translado nenhum (opacidade 1 desde o início), em vez
 * de uma versão degradada ou de elemento que nunca aparece. A decisão fica
 * aqui, no primitivo, para que nenhuma seção precise se lembrar dela.
 */

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/** Sem movimento: nada de translado, nada de escalonamento. */
const staticVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
};

const viewport = { once: true, margin: "-80px" } as const;

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul";
}

export function RevealGroup({ children, className, as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={reduced ? staticVariants : containerVariants}
    >
      {children}
    </Component>
  );
}

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
}

export function RevealItem({ children, className, as = "div" }: RevealItemProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  return (
    <Component className={className} variants={reduced ? staticVariants : itemVariants}>
      {children}
    </Component>
  );
}

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
