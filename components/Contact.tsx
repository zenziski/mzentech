"use client";

import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";

type FormStatus = "idle" | "opening";

export default function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("nome") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const scope = String(data.get("escopo") ?? "").trim();
    const subject = encodeURIComponent(`Novo projeto // ${name || "contato"}`);
    const body = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n\nEscopo do desafio:\n${scope}\n\nEnviado via mzen.tech`,
    );
    setStatus("opening");
    window.location.href = `mailto:ola@mzen.tech?subject=${subject}&body=${body}`;
  };

  return (
    <footer id="contato" className="relative bg-ink/65 pb-16 pt-20 md:pb-10 md:pt-28">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-bone/15 pb-3">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-signal">[ 03 ]</span>
            <span className="eyebrow text-bone/55">CONTATO</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="eyebrow text-bone/40"><span className="hidden sm:inline">TERMINAL / </span>NOVO PROJETO</span>
            <span className="hidden h-3 w-px bg-bone/15 sm:block" />
            <span className="eyebrow flex items-center gap-2 text-bone/40">
              <span className="h-[4px] w-[4px] bg-signal" />
              CANAL ABERTO
            </span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-5 gap-y-14 pt-10 md:pt-14">
          <div className="col-span-12 lg:col-span-7">
            <Reveal>
              <h2
                aria-label="Vamos construir."
                className="display-title text-[clamp(3.1rem,9vw,9rem)] text-bone"
              >
                VAMOS
                <br />
                CONSTRUIR<span className="text-signal">.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-8 grid max-w-2xl grid-cols-12 gap-x-5 gap-y-6 border-t border-bone/15 pt-6">
                <p className="col-span-12 text-[12px] leading-[1.9] text-bone/65 sm:col-span-7">
                  Se o seu sistema é crítico, a conversa começa pelo problema —
                  não pelo slide. Diagnóstico técnico direto, sem intermediários
                  e sem compromisso de proposta genérica.
                </p>
                <div className="col-span-12 flex flex-col justify-between gap-3 sm:col-span-5 sm:items-end sm:text-right">
                  <a
                    href="mailto:ola@mzen.tech"
                    className="group inline-flex items-center gap-2 border-b border-bone/25 pb-1 font-mono text-[12px] text-bone/90 transition-colors hover:border-signal hover:text-signal"
                  >
                    OLA@MZEN.TECH
                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      ↗
                    </span>
                  </a>
                  <span className="font-mono text-[9px] tracking-[0.1em] text-bone/40">
                    SÃO PAULO / BRASIL
                    <br />
                    REMOTO GLOBAL
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-16 hidden grid-cols-2 gap-x-10 border-t border-bone/10 pt-5 sm:grid">
                <div>
                  <span className="eyebrow text-bone/30">JANELA ATUAL</span>
                  <p className="mt-2 font-display text-[15px] font-medium tracking-[-0.02em] text-bone/75">
                    Q1 / 2026
                  </p>
                </div>
                <div>
                  <span className="eyebrow text-bone/30">MODELO</span>
                  <p className="mt-2 font-display text-[15px] font-medium tracking-[-0.02em] text-bone/75">
                    PROJETO / DIAGNÓSTICO
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="col-span-12 lg:col-span-4 lg:col-start-9" delay={0.08}>
            <form
              onSubmit={handleSubmit}
              className="status-panel backdrop-blur-[2px]"
              aria-label="Formulário de contato"
            >
              <div className="flex items-center justify-between border-b border-bone/15 px-4 py-3">
                <span className="font-mono text-[8px] tracking-[0.1em] text-bone/45">
                  mzen@consulting:~$ init --project
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-[4px] w-[4px] bg-signal" />
                  <span className="font-mono text-[7px] tracking-[0.12em] text-bone/30">TLS</span>
                </span>
              </div>

              <div className="space-y-5 px-4 pb-4 pt-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-bone/45"
                  >
                    <span className="text-signal">&gt;</span> SEU_NOME
                  </label>
                  <input
                    id="contact-name"
                    name="nome"
                    type="text"
                    required
                    autoComplete="name"
                    className="field mt-1"
                    placeholder="digite aqui"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-bone/45"
                  >
                    <span className="text-signal">&gt;</span> EMAIL_CORPORATIVO
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    inputMode="email"
                    className="field mt-1"
                    placeholder="nome@empresa.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-scope"
                    className="flex items-center gap-1.5 font-mono text-[8px] tracking-[0.14em] text-bone/45"
                  >
                    <span className="text-signal">&gt;</span> ESCOPO_DO_DESAFIO
                  </label>
                  <textarea
                    id="contact-scope"
                    name="escopo"
                    required
                    rows={2}
                    className="field mt-1"
                    placeholder="sistema, contexto e o que está em jogo"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-between gap-4 bg-signal px-4 py-4 text-ink transition-colors duration-200 hover:bg-bone"
                >
                  <span className="font-mono text-[10px] font-semibold tracking-[0.12em]">
                    {status === "opening" ? "ABRINDO CANAL..." : "TRANSMITIR"}
                  </span>
                  <span className="font-mono text-[15px] transition-transform duration-300 group-hover:translate-x-1">
                    -&gt;
                  </span>
                </button>

                <div
                  className="flex items-start justify-between gap-4 border-t border-bone/10 pt-3"
                  aria-live="polite"
                >
                  <span className="font-mono text-[8px] leading-[1.6] text-bone/35">
                    {status === "opening" ? (
                      <>
                        &gt; transmissao_preparada
                        <br />
                        &gt; abrindo_cliente_email
                        <span className="blink ml-1 inline-block h-2.5 w-1.5 translate-y-0.5 bg-signal" />
                      </>
                    ) : (
                      <>
                        &gt; aguardando_input
                        <span className="blink ml-1 inline-block h-2.5 w-1.5 translate-y-0.5 bg-signal" />
                      </>
                    )}
                  </span>
                  <span className="max-w-[9rem] text-right font-mono text-[7px] leading-[1.5] text-bone/30">
                    O ENVIO ABRE SEU CLIENTE DE E-MAIL. NENHUM DADO É ARMAZENADO.
                  </span>
                </div>
              </div>
            </form>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-6 border-t border-bone/15 pt-4 md:mt-24">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[8px] tracking-[0.1em] text-bone/30">
            <span>© 2026 MZEN.TECH</span>
            <span className="h-2.5 w-px bg-bone/15" />
            <span>ARQUITETURA / SOFTWARE / IA</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[8px] tracking-[0.1em] text-bone/30">
            <span className="hidden md:inline">23.5505° S / 46.6333° W</span>
            <a href="#top" className="group flex items-center gap-2 transition-colors hover:text-signal">
              VOLTAR AO TOPO
              <span className="transition-transform duration-300 group-hover:-translate-y-1">↑</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
