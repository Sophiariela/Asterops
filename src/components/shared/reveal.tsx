"use client";

import * as React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/** Uma entrada só, curta e sem deslocamento grande. */
const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 0.55;
const SHIFT = 10;

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: SHIFT },
  visible: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
};

/**
 * Variantes neutras para `prefers-reduced-motion: reduce`.
 *
 * O estado oculto já é o visível: zerar a animação não pode virar
 * `opacity: 0` permanente.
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

/**
 * Entrada única.
 *
 * O elemento continua sendo `motion.div` mesmo com movimento reduzido:
 * trocar por um `<div>` simples parece mais limpo e é um bug — o framer
 * aplica opacity/transform direto no nó, fora do React, e na troca o React
 * reaproveita o mesmo elemento sem limpar esse style, deixando o bloco
 * preso em `opacity: 0`.
 *
 * `delay` existe para orquestrar duas partes de uma mesma dobra. Não é para
 * espalhar fade-up por toda a página — na home só o hero usa este
 * componente, de propósito.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: SHIFT }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={reduced ? { duration: 0 } : { duration: DURATION, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}
