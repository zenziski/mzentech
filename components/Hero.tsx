"use client";

import { motion, useReducedMotion } from "framer-motion";

const lines = ["ARQUITETURA", "DE SOFTWARE", "PARA OPERAÇÕES", "QUE NÃO PARAM."];

const metrics = [
  { label: "REDUÇÃO DE CUSTO CLOUD", value: "-45%" },
  { label: "ARQUITETURA", value: "DISTRIBUÍDA / AI" },
  { label: "LATÊNCIA P95", value: "< 50MS" },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pt-16"
    >
      <div className="shell flex flex-1 flex-col pb-16 pt-6 sm:pt-8 md:pb-8 md:pt-10">
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="flex items-start justify-between gap-5 border-b border-bone/10 pb-3"
        >
          <span className="eyebrow text-bone/45">ENGENHARIA INDEPENDENTE<span className="hidden sm:inline"> / BRASIL</span></span>
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[9px] tracking-[0.12em] text-bone/35 sm:inline">
              23.5505° S / 46.6333° W
            </span>
            <span className="hidden h-3 w-px bg-bone/15 sm:block" />
            <span className="eyebrow text-bone/45"><span className="hidden sm:inline">PORTFÓLIO </span>2026</span>
          </div>
        </motion.div>

        <div className="flex flex-1 items-end pt-10 sm:pt-16 md:pt-28">
          <div className="grid w-full grid-cols-12 items-end gap-x-5 gap-y-8 lg:gap-y-14">
            <div className="col-span-12 lg:col-span-8">
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.25 }}
                className="mb-5 flex items-center gap-3"
              >
                <span className="font-mono text-[13px] leading-none text-signal">+</span>
                <span className="eyebrow text-bone/55">
                  SISTEMAS CRÍTICOS<span className="hidden sm:inline"> / ALTA PERFORMANCE</span>
                </span>
                <span className="h-px w-12 bg-bone/20" />
              </motion.div>

              <h1
                aria-label="Arquitetura de software para operações que não param."
                className="display-tight hero-shadow font-display text-[clamp(2.5rem,8.2vw,8.5rem)] font-bold tracking-[-0.055em] text-bone"
              >
                <span aria-hidden="true">
                  {lines.map((line, index) => (
                    <span key={line} className="block">
                      <motion.span
                        className="block"
                        initial={reduce ? false : { opacity: 0, y: 26 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.9,
                          delay: 0.28 + index * 0.08,
                          ease: [0.76, 0, 0.24, 1],
                        }}
                      >
                        {index === lines.length - 1 ? (
                          <>
                            QUE NÃO PARAM<span className="text-signal">.</span>
                          </>
                        ) : (
                          line
                        )}
                      </motion.span>
                    </span>
                  ))}
                </span>
              </h1>

              <motion.div
                initial={reduce ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.85 }}
                className="mt-6 grid grid-cols-12 items-end gap-4 border-t border-bone/10 pt-5"
              >
                <p className="col-span-12 max-w-xl text-[12px] leading-[1.75] text-bone/60 sm:col-span-8 sm:text-[13px]">
                  Projetamos, modernizamos e escalamos sistemas de alta exigência.
                  Engenharia pragmática, sem comitê e sem ruído — código feito para
                  durar.
                </p>
                <div className="col-span-12 flex items-center gap-2 sm:col-span-4 sm:justify-end">
                  <span className="h-[5px] w-[5px] bg-signal" />
                  <span className="eyebrow text-bone/40">ZERO BUROCRACIA</span>
                </div>
              </motion.div>
            </div>

            <motion.aside
              initial={reduce ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.72, ease: [0.76, 0, 0.24, 1] }}
              className="relative col-span-12 self-end lg:col-span-4"
              aria-label="Métricas de impacto"
            >
              <span className="absolute -left-1.5 -top-1.5 font-mono text-[10px] text-bone/25">+</span>
              <span className="absolute -right-1.5 -top-1.5 font-mono text-[10px] text-bone/25">+</span>
              <span className="absolute -bottom-1.5 -left-1.5 font-mono text-[10px] text-bone/25">+</span>
              <span className="absolute -bottom-1.5 -right-1.5 font-mono text-[10px] text-bone/25">+</span>

              <div className="status-panel backdrop-blur-[2px]">
                <div className="flex items-center justify-between border-b border-bone/15 px-4 py-2.5">
                  <span className="eyebrow text-bone/40">MÉTRICAS_DE_IMPACTO</span>
                  <span className="font-mono text-[9px] text-bone/30">v.2026</span>
                </div>

                <div className="divide-y divide-bone/10">
                  {metrics.map((metric, index) => (
                    <div
                      key={metric.label}
                      className="flex items-center justify-between gap-4 px-4 py-3"
                    >
                      <span className="font-mono text-[9px] tracking-[0.08em] text-bone/40">
                        {String(index + 1).padStart(2, "0")} / {metric.label}
                      </span>
                      <span className="whitespace-nowrap font-display text-[15px] font-semibold tracking-[-0.02em] text-bone md:text-[17px]">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>

                <a
                  href="#contato"
                  className="group flex items-center justify-between gap-4 border-t border-bone/15 bg-signal px-4 py-4 text-ink transition-colors duration-200 hover:bg-bone"
                >
                  <span className="font-mono text-[10px] font-semibold tracking-[0.1em]">
                    INICIAR DIAGNÓSTICO
                  </span>
                  <span className="font-mono text-[15px] transition-transform duration-300 group-hover:translate-x-1">
                    -&gt;
                  </span>
                </a>

                <div className="flex items-center justify-between px-4 py-2.5">
                  <span className="font-mono text-[8px] tracking-[0.1em] text-bone/30">
                    RESPOSTA &lt; 24H
                  </span>
                  <span className="font-mono text-[8px] tracking-[0.1em] text-bone/30">
                    SLOTS: 02 / Q1
                  </span>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="mt-6 flex items-end justify-between gap-6 border-t border-bone/10 pt-3 md:mt-8"
        >
          <a
            href="#manifesto"
            className="group flex items-center gap-3 font-mono text-[9px] tracking-[0.16em] text-bone/45 transition-colors hover:text-bone"
          >
            <span className="relative block h-8 w-px overflow-hidden bg-bone/15">
              <span className="absolute left-0 top-0 h-3 w-px animate-[scroll-cue_2.4s_ease-in-out_infinite] bg-signal" />
            </span>
            SCROLL TO INSPECT
          </a>
          <div className="hidden items-center gap-6 font-mono text-[9px] tracking-[0.12em] text-bone/30 sm:flex">
            <span>TI / ARQUITETURA / IA</span>
            <span className="h-3 w-px bg-bone/15" />
            <span>REMOTO GLOBAL</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
