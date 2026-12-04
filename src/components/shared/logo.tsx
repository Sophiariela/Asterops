import Link from "next/link";

import { AsterMark } from "@/components/shared/aster-mark";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/**
 * Logotipo.
 *
 * A marca desenhada ao lado do nome em display, sem a caixinha arredondada
 * com fundo de acento — aquela moldura era um selo de kit de componentes, não
 * uma identidade. No hover só a marca reage, girando um doze avos: o ângulo
 * de um raio, não uma volta decorativa.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-2.5 text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background",
        className,
      )}
    >
      <AsterMark
        className="h-[18px] w-[18px] text-accent-ink transition-transform duration-500 ease-out-quint motion-reduce:transition-none group-hover:rotate-[30deg]"
        weight={4}
      />
      <span className="font-display text-xl leading-none tracking-tight">{siteConfig.name}</span>
    </Link>
  );
}
