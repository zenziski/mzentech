"use client";

import { useEffect, useState } from "react";

const links = [
  { index: "01", label: "PROJETOS", href: "#projetos" },
  { index: "02", label: "CAPACIDADES", href: "#capacidades" },
  { index: "03", label: "CONTATO", href: "#contato" },
];

export default function Header() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = window.setInterval(update, 1000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-bone/15 bg-ink/90 backdrop-blur-[6px]">
        <div className="shell flex h-16 items-center justify-between gap-4">
          <a
            href="#top"
            className="group flex min-w-0 items-center gap-2.5"
            aria-label="mzen.tech — voltar ao início"
          >
            <span className="font-display text-[17px] font-bold leading-none tracking-[-0.04em] text-bone">
              mzen.tech
            </span>
            <span className="mb-2 h-[3px] w-[3px] bg-signal transition-transform duration-300 group-hover:scale-150" />
            <span className="eyebrow hidden truncate text-bone/40 sm:inline">
              // CONSULTORIA DE ENGENHARIA
            </span>
          </a>

          <div className="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 lg:flex">
            <span className="signal-dot" aria-hidden="true" />
            <span className="eyebrow text-bone/70">DISPONÍVEL PARA PROJETOS</span>
            <span className="h-3 w-px bg-bone/15" aria-hidden="true" />
            <span className="eyebrow tabular-nums text-bone/35">{time} BRT</span>
          </div>

          <nav aria-label="Navegação principal" className="hidden md:block">
            <ul className="flex items-center gap-5 lg:gap-7">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group flex items-baseline gap-1 whitespace-nowrap font-mono text-[10px] tracking-[0.1em] text-bone/55 transition-colors duration-200 hover:text-bone"
                  >
                    <span className="text-signal/80">[</span>
                    <span>{link.index}.</span>
                    <span className="relative">
                      {link.label}
                      <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-300 group-hover:scale-x-100" />
                    </span>
                    <span className="text-signal/80">]</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <span className="signal-dot" aria-hidden="true" />
            <span className="eyebrow text-bone/55">ONLINE</span>
          </div>
        </div>
      </header>

      <nav
        aria-label="Navegação móvel"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-bone/15 bg-ink/95 backdrop-blur-[6px] md:hidden"
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex items-center justify-center gap-1.5 border-r border-bone/10 py-3.5 font-mono text-[9px] tracking-[0.1em] text-bone/65 last:border-r-0 active:bg-signal active:text-ink"
          >
            <span className="text-signal/80">{link.index}</span>
            <span>{link.label}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
