import { cn } from "@/lib/utils";

/**
 * Esquema pequeno de cada frente, para o painel do mega menu.
 *
 * Não é demonstração interativa e não finge ser interface: é diagrama. A
 * demo que funciona de verdade (carrinho, dashboard, agente) vive no
 * explorador da home, onde há altura para ela — enfiar aquilo num dropdown
 * daria 900px de menu e brigaria com o fechar-ao-sair.
 *
 * Construído com barra e ponto, nos tokens que o site já usa. Sem gradiente,
 * sem glow, sem screenshot inventado. `aria-hidden` porque o painel já
 * explica em texto o que o desenho ilustra.
 */

const bar = "rounded-sm bg-muted-foreground/20";
const barAccent = "rounded-sm bg-accent/40";

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex h-full min-h-32 flex-col gap-2 rounded-lg border border-border/70 bg-secondary/30 p-3",
        className,
      )}
    >
      {children}
    </div>
  );
}

function Websites() {
  return (
    <Frame>
      <div className="flex items-center gap-1.5 border-b border-border/60 pb-2">
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30" />
        <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/30" />
        <span className={cn("ml-1 h-1.5 w-16", bar)} />
      </div>
      <span className={cn("h-3 w-3/4", barAccent)} />
      <span className={cn("h-1.5 w-1/2", bar)} />
      <div className="mt-auto grid grid-cols-3 gap-1.5">
        <span className={cn("h-6", bar)} />
        <span className={cn("h-6", bar)} />
        <span className={cn("h-6", bar)} />
      </div>
    </Frame>
  );
}

function Ecommerce() {
  return (
    <Frame>
      <div className="grid grid-cols-3 gap-1.5">
        <span className={cn("h-10", bar)} />
        <span className={cn("h-10 ring-1 ring-accent/50", barAccent)} />
        <span className={cn("h-10", bar)} />
      </div>
      <span className={cn("h-1.5 w-1/3", bar)} />
      <div className="mt-auto flex items-center justify-between border-t border-border/60 pt-2">
        <span className={cn("h-1.5 w-12", bar)} />
        <span className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-sm border border-accent/50 bg-accent/20" />
          <span className="font-mono text-[9px] text-accent-ink">2</span>
        </span>
      </div>
    </Frame>
  );
}

function BusinessSoftware() {
  return (
    <Frame className="flex-row gap-3">
      <div className="flex w-1/4 flex-col gap-1.5 border-r border-border/60 pr-2">
        <span className={cn("h-1.5 w-full", barAccent)} />
        <span className={cn("h-1.5 w-4/5", bar)} />
        <span className={cn("h-1.5 w-4/5", bar)} />
        <span className={cn("h-1.5 w-3/5", bar)} />
      </div>
      <div className="flex flex-1 flex-col gap-1.5">
        <div className="grid grid-cols-3 gap-1.5">
          <span className={cn("h-5", bar)} />
          <span className={cn("h-5", bar)} />
          <span className={cn("h-5", bar)} />
        </div>
        <span className={cn("h-1.5 w-full", bar)} />
        <span className={cn("h-1.5 w-5/6", bar)} />
        <span className={cn("h-1.5 w-full", bar)} />
        <span className={cn("h-1.5 w-2/3", bar)} />
      </div>
    </Frame>
  );
}

function Automation() {
  return (
    <Frame>
      <div className="flex items-center gap-2">
        <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
        <span className={cn("h-1.5 w-20", barAccent)} />
      </div>
      <div className="ml-[3px] flex flex-1 flex-col gap-2 border-l border-dashed border-border pl-4">
        <span className={cn("h-1.5 w-full", bar)} />
        <span className={cn("h-1.5 w-5/6", bar)} />
        <span className={cn("h-1.5 w-2/3", bar)} />
      </div>
      <span className={cn("mt-auto h-1.5 w-1/2", barAccent)} />
    </Frame>
  );
}

function AiAgents() {
  return (
    <Frame>
      <span className={cn("h-4 w-3/5 self-end", bar)} />
      <span className={cn("h-4 w-2/3", barAccent)} />
      <span className={cn("h-4 w-1/2 self-end", bar)} />
      <div className="mt-auto flex items-center gap-1.5 border-t border-border/60 pt-2">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-accent-ink">
          handover
        </span>
      </div>
    </Frame>
  );
}

function Custom() {
  return (
    <Frame>
      {[
        { label: "01", width: "w-1/3" },
        { label: "02", width: "w-2/3" },
        { label: "03", width: "w-full" },
      ].map((phase, index) => (
        <div key={phase.label} className="flex items-center gap-2">
          <span className="font-mono text-[9px] text-muted-foreground/70">{phase.label}</span>
          <span className={cn("h-3", phase.width, index === 0 ? barAccent : bar)} />
        </div>
      ))}
      <span className={cn("mt-auto h-1.5 w-1/4", bar)} />
    </Frame>
  );
}

const previews: Record<string, () => React.JSX.Element> = {
  websites: Websites,
  ecommerce: Ecommerce,
  "business-software": BusinessSoftware,
  automation: Automation,
  "ai-agents": AiAgents,
  custom: Custom,
};

export function MiniPreview({ areaId }: { areaId: string }) {
  const Preview = previews[areaId];
  if (!Preview) return null;
  return <Preview />;
}
