interface AsterMarkProps {
  className?: string;
  /** Espessura do traço no sistema do viewBox (100×100). */
  weight?: number;
  /** Rótulo acessível. Sem ele a marca é decorativa e fica escondida do leitor. */
  title?: string;
}

/**
 * A marca Aster — um asterisco radial, desenhado.
 *
 * "Aster" é estrela em grego, e o asterisco já era o símbolo do estúdio. Em
 * vez do ícone de biblioteca dentro de um quadradinho arredondado, aqui ele é
 * construído: doze raios a partir de um vazio central, com cada terceiro raio
 * mais longo. O ritmo 3-em-3 é o que impede que vire um sol genérico.
 *
 * É o único elemento gráfico não-tipográfico da home, e tem motivo para
 * existir: é o nome do estúdio. Serve de âncora no hero, de marcador no
 * índice e de assinatura no colofão — mesma forma, três escalas.
 */
export function AsterMark({ className, weight = 1.6, title }: AsterMarkProps) {
  const spokes = 12;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={weight}
      strokeLinecap="butt"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {Array.from({ length: spokes }, (_, i) => {
        const angle = (i * 360) / spokes;
        const long = i % 3 === 0;
        return (
          <line
            key={angle}
            x1="50"
            y1={long ? 4 : 17}
            x2="50"
            y2="37"
            transform={`rotate(${angle} 50 50)`}
          />
        );
      })}
    </svg>
  );
}
