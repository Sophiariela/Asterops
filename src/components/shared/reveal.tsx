"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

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

/**
 * Variantes neutras para `prefers-reduced-motion: reduce`.
 *
 * O conteúdo precisa continuar aparecendo: zerar a animação não pode virar
 * `opacity: 0` permanente. Então o estado oculto já é o visível.
 */
const staticContainerVariants: Variants = { hidden: {}, visible: {} };
const staticItemVariants: Variants = { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } };

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}

export function RevealGroup({ children, className, as = "div" }: RevealProps) {
  const reduced = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={reduced ? staticContainerVariants : containerVariants}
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
    <Component className={className} variants={reduced ? staticItemVariants : itemVariants}>
      {children}
    </Component>
  );
}

export function Reveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();

  /**
   * O elemento continua sendo `motion.div` mesmo com movimento reduzido.
   *
   * Trocar por um `<div>` simples parece mais limpo e é um bug: o framer
   * aplica `opacity`/`transform` direto no nó, fora do React. Na troca o
   * React reaproveita o mesmo `<div>` e não remove esse style inline, então
   * o bloco ficava preso em `opacity: 0` — hero invisível para quem pede
   * menos movimento. Mantendo o mesmo tipo de elemento, o próprio framer
   * reescreve o style para o estado visível.
   */
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduced ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
