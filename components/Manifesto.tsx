"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";

const principles = [
  {
    index: "01",
    title: "ENTENDER O PROBLEMA PRIMEIRO",
    detail: "Antes de qualquer linha de código, entendemos o seu negócio e o que está em jogo. Solução só faz sentido quando o problema está claro.",
  },
  {
    index: "02",
    title: "A BASE ANTES DA FERRAMENTA",
    detail: "Escolhemos a estrutura certa e documentamos cada decisão. Ferramenta da moda não substitui um bom planejamento.",
  },
  {
    index: "03",
    title: "NO AR E FUNCIONANDO",
    detail: "O que importa é o sistema rodando bem, sendo monitorado e fácil de manter. Entrega não termina na apresentação.",
  },
];

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLElement>(null);
  const photoInView = useInView(photoRef, { once: true, margin: "-12% 0px -12% 0px" });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["-5%", "5%"],
  );

  return (
    <section
      id="manifesto"
      ref={sectionRef}
      className="relative border-b border-bone/15 bg-ink/40"
    >
      <div className="shell py-20 md:py-28">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-bone/15 pb-3">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-signal">[ 00 ]</span>
            <span className="eyebrow text-bone/55">MANIFESTO</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="eyebrow hidden text-bone/40 sm:inline">COMO TRABALHAMOS</span>
            <span className="hidden h-3 w-px bg-bone/15 sm:block" />
            <span className="eyebrow hidden text-bone/40 sm:inline">FIG. 01</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-5 gap-y-12 pt-10 md:pt-14">
          <Reveal className="col-span-12 lg:col-span-7" y={32}>
            <figure ref={photoRef} className="relative">
              <div className="photo-frame noise-photo relative aspect-[4/5] overflow-hidden border border-bone/15 sm:aspect-[4/3] lg:aspect-[5/4]">
                <motion.div className="absolute inset-[-6%]" style={{ y: imageY }}>
                  <Image
                    src="/images/estrutura-01.jpg"
                    alt="Estrutura arquitetônica em concreto vista em contra-plongée"
                    fill
                    priority={false}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="photo-mono object-cover"
                  />
                </motion.div>

                <div className="photo-wash" aria-hidden="true" />
                <div className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-ink/80 via-transparent to-ink/15" />

                <span className="photo-rule left-[32.5%] top-0 z-[4] h-full w-px opacity-40" aria-hidden="true" />
                <span className="photo-rule left-0 top-[65.5%] z-[4] h-px w-full opacity-40" aria-hidden="true" />
                <span className="absolute left-[32.5%] top-[65.5%] z-[4] -translate-x-1/2 -translate-y-1/2 font-mono text-[10px] text-bone/50">
                  +
                </span>

                <div className="absolute left-4 top-4 z-[4] flex items-center gap-2">
                  <span className="h-[4px] w-[4px] bg-signal" />
                  <span className="font-mono text-[9px] tracking-[0.12em] text-bone/70">
                    FIG. 01 / ESTRUTURA
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 z-[4] flex flex-wrap items-end justify-between gap-2 p-4">
                  <span className="font-mono text-[9px] leading-relaxed tracking-[0.1em] text-bone/55">
                    CONCRETO / CARGA / TEMPO
                  </span>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-bone/40">
                    SÃO PAULO — BR
                  </span>
                </div>
              </div>

              <motion.div
                aria-hidden="true"
                initial={reduce ? { scaleY: 0 } : { scaleY: 1 }}
                animate={{ scaleY: photoInView || reduce ? 0 : 1 }}
                transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
                className="pointer-events-none absolute inset-0 z-[6] origin-top bg-ink"
              />

              <figcaption className="mt-3 flex items-center justify-between border-t border-bone/10 pt-3">
                <span className="font-mono text-[9px] tracking-[0.08em] text-bone/30">
                  O QUE CONSTRUÍMOS PRECISA AGUENTAR O PESO.
                </span>
                <span className="hidden font-mono text-[9px] text-bone/30 sm:block">
                  REF. 04/26
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="hidden items-end justify-center lg:col-span-1 lg:flex">
            <span className="rotate-180 font-mono text-[8px] uppercase tracking-[0.22em] text-bone/25 [writing-mode:vertical-rl]">
              FIG. 01 — CARGA / RESISTÊNCIA / TEMPO
            </span>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:col-start-9">
            <Reveal>
              <span className="eyebrow text-signal">00 / FILOSOFIA</span>
              <h2 className="display-title mt-5 text-[clamp(2.3rem,4vw,4.2rem)] text-bone">
                SOFTWARE
                <br />
                SEM{" "}
                <span className="outline-text">
                  INTERMEDIÁRIOS.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 space-y-5 border-t border-bone/15 pt-6 text-[12px] leading-[1.9] text-bone/65">
                <p>
                  A mzen.tech é uma consultoria independente de tecnologia.
                  Trabalhamos lado a lado com quem decide, sem camadas de
                  intermediários e sem a burocracia de sempre.
                </p>
                <p>
                  O jeito é simples: entender o problema, planejar a solução,
                  executar com cuidado e entregar algo que funcione de verdade.
                  Tecnologia feita para durar — não para impressionar em reunião.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <ul className="mt-8 border-t border-bone/15">
                {principles.map((principle) => (
                  <li
                    key={principle.index}
                    className="group border-b border-bone/10 py-4 transition-colors duration-300 hover:bg-bone/[0.025]"
                  >
                    <div className="grid grid-cols-[2rem_1fr] gap-3">
                      <span className="font-mono text-[9px] text-signal/85">
                        {principle.index}
                      </span>
                      <div>
                        <h3 className="font-display text-[13px] font-semibold tracking-[-0.01em] text-bone/90">
                          {principle.title}
                        </h3>
                        <p className="mt-1.5 text-[10.5px] leading-[1.7] text-bone/50">
                          {principle.detail}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="mt-8 border-l border-signal pl-4">
                <p className="font-display text-[clamp(1.15rem,2vw,1.55rem)] font-medium leading-[1.25] tracking-[-0.02em] text-bone/85">
                  Menos reunião.
                  <br />
                  Mais solução no ar.
                </p>
                <span className="mt-3 block font-mono text-[9px] tracking-[0.12em] text-bone/30">
                  MZEN.TECH / COMO A GENTE TRABALHA
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
