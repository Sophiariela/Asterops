/**
 * Taxonomia comercial da navegação.
 *
 * O catálogo no banco tem quatro categorias e dezesseis soluções. A
 * navegação fala em seis frentes, porque é assim que o cliente procura —
 * "e-commerce" e "agente de IA" são perguntas próprias, não subitens de uma
 * categoria maior.
 *
 * Esta camada é só apresentação: `href` aponta para rota que já existe e
 * `solutionSlugs` liga a frente às linhas reais de `Service`, de onde saem
 * lista de soluções e integrações. Nada aqui inventa oferta — se o slug não
 * existir no banco, a frente aparece sem aquela linha em vez de mentir.
 */
export interface ServiceArea {
  /** Identificador estável, usado no ARIA e no registro de demonstração. */
  id: string;
  /** Numeração editorial em mono: "01".."06". */
  code: string;
  name: string;
  /** Uma linha, para o trilho do mega menu. */
  blurb: string;
  /** Manchete do painel direito. */
  panelTitle: string;
  /** Subtítulo do painel direito. */
  panelDescription: string;
  /** Que problema de negócio a frente remove. Usado no explorador da home. */
  problem: string;
  /** Como o trabalho funciona na prática. Usado no explorador da home. */
  how: string;
  /**
   * O que a frente entrega, em substantivos curtos.
   *
   * Eram frases ("Structure built around one primary action"), que no painel
   * viravam uma segunda descrição. Substantivo curto é escaneável e cabe em
   * duas colunas sem quebrar.
   */
  capabilities: string[];
  /** Rota existente da frente. */
  href: string;
  ctaLabel: string;
  /** Slugs de `Service` que compõem esta frente. */
  solutionSlugs: string[];
}

/**
 * Segmento de cliente.
 *
 * `challenge` é o problema operacional que o segmento vive; `solution` é o
 * que a Aster desenvolveria; `example` é uma aplicação prática descrita de
 * forma genérica. Nenhum cliente é nomeado e nenhum case é afirmado — o
 * briefing proíbe, e não existe versão verificável disso.
 */
export interface ClientSegment {
  id: string;
  /** Numeracao editorial em mono: "01".."06". */
  code: string;
  name: string;
  blurb: string;
  challenge: string;
  solution: string;
  example: string;
  /** Ids de `ServiceArea` relacionadas. */
  relatedAreaIds: string[];
  ctaLabel: string;
}
