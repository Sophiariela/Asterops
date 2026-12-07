"use client";

import * as React from "react";

/**
 * Teclado de um seletor de abas, num lugar só.
 *
 * O padrão ARIA pede seta para andar, Home/End para os extremos, e foco
 * seguindo a seleção (roving tabindex): só a aba ativa é alcançável por Tab,
 * então o teclado não precisa atravessar quatro abas para chegar ao painel.
 *
 * Aceita os dois eixos de seta de propósito. O seletor de soluções é uma
 * coluna no desktop e uma faixa horizontal no celular — fixar um eixo faria
 * metade dos visitantes apertarem a seta "errada".
 */
export function useTabs(count: number, initial = 0) {
  const [active, setActive] = React.useState(initial);
  const refs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const select = React.useCallback(
    (index: number) => {
      if (count === 0) return;
      const next = (index + count) % count;
      setActive(next);
      refs.current[next]?.focus();
    },
    [count],
  );

  const onKeyDown = React.useCallback(
    (event: React.KeyboardEvent<HTMLElement>) => {
      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          event.preventDefault();
          select(active + 1);
          break;
        case "ArrowUp":
        case "ArrowLeft":
          event.preventDefault();
          select(active - 1);
          break;
        case "Home":
          event.preventDefault();
          select(0);
          break;
        case "End":
          event.preventDefault();
          select(count - 1);
          break;
        default:
          break;
      }
    },
    [active, count, select],
  );

  /** Props do botão de aba número `index`. */
  const tabProps = React.useCallback(
    (index: number, idPrefix: string) => ({
      ref: (node: HTMLButtonElement | null) => {
        refs.current[index] = node;
      },
      role: "tab" as const,
      id: `${idPrefix}-tab-${index}`,
      "aria-selected": active === index,
      "aria-controls": `${idPrefix}-panel-${index}`,
      tabIndex: active === index ? 0 : -1,
      onClick: () => setActive(index),
      onKeyDown,
    }),
    [active, onKeyDown],
  );

  /** Props do painel correspondente. */
  const panelProps = React.useCallback(
    (index: number, idPrefix: string) => ({
      role: "tabpanel" as const,
      id: `${idPrefix}-panel-${index}`,
      "aria-labelledby": `${idPrefix}-tab-${index}`,
      tabIndex: 0,
    }),
    [],
  );

  return { active, setActive, onKeyDown, tabProps, panelProps };
}
