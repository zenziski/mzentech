import Reveal from "./Reveal";

const capabilities = [
  {
    index: "01",
    title: "ARQUITETURA CLOUD & ESCALA",
    description:
      "Sistemas distribuídos desenhados para carga real, custo previsível e falha parcial. Infraestrutura como código, sem caixas-pretas.",
    items: [
      "AWS / GCP / AZURE",
      "KUBERNETES / TERRAFORM",
      "OBSERVABILIDADE DISTRIBUÍDA",
      "SRE / CAPACIDADE / CUSTO",
      "MULTI-REGION / RESILIÊNCIA",
    ],
  },
  {
    index: "02",
    title: "ENGENHARIA DE IA & AGENTES",
    description:
      "IA aplicada a operações reais: inferência econômica, contexto confiável e sistemas avaliáveis. Sem demo, sem alucinação de negócio.",
    items: [
      "LLM APLICADA / ROTEAMENTO",
      "RAG / VECTOR SEARCH",
      "AGENTES / TOOL USE",
      "AVALIAÇÃO OFFLINE / GUARDRAILS",
      "INFERÊNCIA DE BAIXO CUSTO",
    ],
  },
  {
    index: "03",
    title: "MODERNIZAÇÃO DE SISTEMAS LEGADOS",
    description:
      "Migração incremental de plataformas críticas, com rollback real e zero janela de parada. Legado não é reescrito: é substituído com engenharia.",
    items: [
      "STRANGLER PATTERN",
      "MIGRAÇÃO DE DADOS / SHADOW READS",
      "APIs / CONTRATOS / BFF",
      "ZERO-DOWNTIME CUTOVER",
      "LEGACY ASSESSMENT",
    ],
  },
];

export default function Capabilities() {
  return (
    <section id="capacidades" className="relative border-b border-bone/15 py-20 md:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-bone/15 pb-3">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-signal">[ 02 ]</span>
            <span className="eyebrow text-bone/55">CAPACIDADES</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="eyebrow text-bone/40">03 ÁREAS<span className="hidden sm:inline"> / ENGENHARIA APLICADA</span></span>
            <span className="hidden h-3 w-px bg-bone/15 sm:block" />
            <span className="eyebrow hidden text-bone/40 sm:inline">STACK-AGNOSTIC</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-5 gap-y-8 pb-10 pt-10 md:pb-14 md:pt-14">
          <Reveal className="col-span-12 lg:col-span-8">
            <h2 className="display-title text-[clamp(2.7rem,6.8vw,6.5rem)] text-bone">
              CAPACIDADES
              <br />
              NUCLEARES<span className="text-signal">.</span>
            </h2>
          </Reveal>
          <Reveal
            className="col-span-12 flex items-end lg:col-span-4 lg:justify-end"
            delay={0.08}
          >
            <p className="max-w-sm text-[11px] leading-[1.9] text-bone/60 lg:text-right">
              Três frentes técnicas, um mesmo princípio: decisões estruturais
              antes de ferramentas. Atuação como arquiteto e executor, do
              diagnóstico ao sistema em operação.
            </p>
          </Reveal>
        </div>

        <Reveal y={28}>
          <div className="grid grid-cols-1 border-l border-t border-bone/15 md:grid-cols-3">
            {capabilities.map((capability, index) => (
              <a
                key={capability.index}
                href="#contato"
                className={`capability-card group relative flex min-h-[360px] flex-col justify-between border-b border-r border-bone/15 bg-ink/75 p-5 md:min-h-[430px] md:p-6 ${
                  index === 1 ? "md:bg-ink/70" : ""
                }`}
                aria-label={`${capability.title} — falar sobre este serviço`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="capability-index font-mono text-[10px] text-signal">
                      {capability.index}
                    </span>
                    <span className="capability-muted font-mono text-[16px] leading-none text-bone/30">
                      +
                    </span>
                  </div>

                  <div className="mt-12 md:mt-16">
                    <h3 className="font-display text-[clamp(1.65rem,2.5vw,2.35rem)] font-semibold leading-[0.98] tracking-[-0.04em]">
                      {capability.title}
                    </h3>
                    <p className="capability-muted mt-4 max-w-sm text-[11px] leading-[1.8] text-bone/55">
                      {capability.description}
                    </p>
                  </div>
                </div>

                <div className="mt-10">
                  <ul className="capability-line border-t border-bone/15">
                    {capability.items.map((item) => (
                      <li
                        key={item}
                        className="capability-muted flex items-center justify-between gap-4 border-b border-bone/10 py-2.5 font-mono text-[9px] tracking-[0.06em] text-bone/55"
                      >
                        <span>{item}</span>
                        <span className="font-mono text-[8px] opacity-40">/</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="capability-muted flex items-center gap-2 font-mono text-[8px] tracking-[0.12em] text-bone/45">
                      <span className="signal-dot" aria-hidden="true" />
                      DISPONÍVEL
                    </span>
                    <span className="flex items-center gap-2 font-mono text-[9px] tracking-[0.1em]">
                      EXPLORAR
                      <span className="capability-arrow font-mono text-[14px]">-&gt;</span>
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </Reveal>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[8px] tracking-[0.1em] text-bone/25">
            ATUAÇÃO REMOTA / PRESENCIAL SOB DEMANDA
          </span>
          <span className="font-mono text-[8px] tracking-[0.1em] text-bone/25">
            CONTRATOS POR PROJETO OU RETAINER
          </span>
        </div>
      </div>
    </section>
  );
}
