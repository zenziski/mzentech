"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Reveal from "./Reveal";
import SystemDiagram, { type DiagramSpec } from "./SystemDiagram";

type Project = {
  index: string;
  title: string;
  client: string;
  stack: string[];
  result: string;
  resultLabel: string;
  year: string;
  sector: string;
  duration: string;
  role: string;
  problem: string;
  architecture: string[];
  diagram: DiagramSpec;
};

const projects: Project[] = [
  {
    index: "01",
    title: "PLATAFORMA ENTERPRISE DE IA CONVERSACIONAL",
    client: "GRUPO ATLAS / ATENDIMENTO",
    stack: ["NODE.JS", "REDIS", "AZURE", "LLM"],
    result: "-80%",
    resultLabel: "CUSTO MENSAL",
    year: "2025",
    sector: "SERVIÇOS",
    duration: "14 SEMANAS",
    role: "ARQUITETURA + IMPLEMENTAÇÃO",
    problem:
      "O atendimento operava com prompts duplicados e chamadas diretas a modelos de alto custo. Sem cache, roteamento ou observabilidade, o custo por conversa crescia mais rápido que o volume.",
    architecture: [
      "Gateway único com roteamento semântico entre modelos.",
      "Cache vetorial e memória de sessão em Redis.",
      "Orquestrador stateful com fallback determinístico.",
      "Telemetria por conversa, custo e latência.",
    ],
    diagram: {
      note: "SEMÂNTICA / CACHE / FALLBACK DETERMINÍSTICO",
      nodes: [
        { x: 18, y: 58, w: 104, h: 46, label: "CANAIS", sub: "WEB / WHATSAPP" },
        { x: 150, y: 58, w: 112, h: 46, label: "API GATEWAY", sub: "AUTH / RATE LIMIT" },
        { x: 290, y: 58, w: 172, h: 46, label: "ORQUESTRADOR", sub: "STATE MACHINE", accent: true },
        { x: 150, y: 164, w: 112, h: 44, label: "REDIS", sub: "CACHE / MEMORY" },
        { x: 290, y: 164, w: 172, h: 44, label: "LLM ROUTER", sub: "MULTI-MODEL / FALLBACK" },
        {
          x: 18,
          y: 216,
          w: 444,
          h: 36,
          label: "OBSERVABILIDADE DISTRIBUÍDA",
          sub: "TRACE / CUSTO / LATÊNCIA POR CONVERSA",
        },
      ],
      links: [
        { x1: 122, y1: 81, x2: 150, y2: 81 },
        { x1: 262, y1: 81, x2: 290, y2: 81, accent: true },
        { x1: 206, y1: 104, x2: 206, y2: 164 },
        { x1: 376, y1: 104, x2: 376, y2: 164 },
        { x1: 236, y1: 186, x2: 260, y2: 222, dashed: true },
      ],
    },
  },
  {
    index: "02",
    title: "MODERNIZAÇÃO DE CORE BACKEND",
    client: "FINTA CAPITAL / CORE FINANCEIRO",
    stack: ["GO", "KUBERNETES", "POSTGRES", "KAFKA"],
    result: "-72%",
    resultLabel: "LATÊNCIA P95",
    year: "2025",
    sector: "FINANCEIRO",
    duration: "22 SEMANAS",
    role: "ARQUITETURA + TECH LEAD",
    problem:
      "Um monólito de sete anos concentrava regras de crédito, conciliação e liquidação. Cada deploy exigia janela noturna e o banco relacional virava gargalo em picos.",
    architecture: [
      "Strangler facade para migração incremental sem big bang.",
      "Serviços de domínio isolados por bounded context.",
      "Sagas e outbox transacional para eventos financeiros.",
      "Postgres com particionamento e leitura em réplicas.",
    ],
    diagram: {
      note: "MIGRAÇÃO INCREMENTAL / SAGAS / OUTBOX",
      nodes: [
        { x: 18, y: 58, w: 112, h: 52, label: "LEGACY CORE", sub: "MONOLITO / 7 ANOS" },
        { x: 162, y: 58, w: 130, h: 52, label: "STRANGLER FACADE", sub: "ROTEAMENTO / SHADOW", accent: true },
        { x: 326, y: 58, w: 138, h: 52, label: "DOMAIN SERVICES", sub: "BOUNDED CONTEXT" },
        { x: 162, y: 164, w: 130, h: 44, label: "KAFKA", sub: "OUTBOX / SAGAS" },
        { x: 326, y: 164, w: 138, h: 44, label: "POSTGRES", sub: "PARTITION / READ" },
        {
          x: 18,
          y: 216,
          w: 446,
          h: 36,
          label: "CONTROLE DE DEPLOY",
          sub: "FEATURE FLAGS / CANARY / ROLLBACK",
        },
      ],
      links: [
        { x1: 130, y1: 84, x2: 162, y2: 84 },
        { x1: 292, y1: 84, x2: 326, y2: 84, accent: true },
        { x1: 227, y1: 110, x2: 227, y2: 164 },
        { x1: 395, y1: 110, x2: 395, y2: 164 },
        { x1: 292, y1: 186, x2: 326, y2: 186, dashed: true },
      ],
    },
  },
  {
    index: "03",
    title: "INFRAESTRUTURA DE DADOS EM TEMPO REAL",
    client: "LOGIKA DATA / OPERAÇÕES",
    stack: ["KAFKA", "FLINK", "AWS", "CLICKHOUSE"],
    result: "4.2B",
    resultLabel: "EVENTOS / DIA",
    year: "2024",
    sector: "LOGÍSTICA",
    duration: "18 SEMANAS",
    role: "ARQUITETURA + IMPLEMENTAÇÃO",
    problem:
      "A operação tomava decisões com dados de 24 horas de atraso. Pipelines batch em cadeia quebravam silenciosamente e não havia contrato de schema entre produtores.",
    architecture: [
      "Kafka como backbone de eventos com schema registry.",
      "Streaming stateful em Flink com janelas de 10s.",
      "ClickHouse para séries temporais e consultas operacionais.",
      "SLA monitor com alerta por partição e lag.",
    ],
    diagram: {
      note: "STREAMING / SCHEMA REGISTRY / SLA",
      nodes: [
        { x: 16, y: 58, w: 98, h: 52, label: "SOURCES", sub: "APPS / IOT / ERP" },
        { x: 132, y: 58, w: 100, h: 52, label: "KAFKA", sub: "EVENT BACKBONE" },
        { x: 250, y: 58, w: 100, h: 52, label: "FLINK", sub: "STATEFUL STREAM", accent: true },
        { x: 368, y: 58, w: 96, h: 52, label: "CLICKHOUSE", sub: "OLAP / REALTIME" },
        { x: 132, y: 164, w: 218, h: 44, label: "SLA MONITOR", sub: "LAG / PARTITION / CHECKPOINT" },
        {
          x: 16,
          y: 216,
          w: 448,
          h: 36,
          label: "OBSERVABILIDADE DE PIPELINE",
          sub: "BACKPRESSURE / REPLAY / DATA CONTRACTS",
        },
      ],
      links: [
        { x1: 114, y1: 84, x2: 132, y2: 84 },
        { x1: 232, y1: 84, x2: 250, y2: 84, accent: true },
        { x1: 350, y1: 84, x2: 368, y2: 84, accent: true },
        { x1: 300, y1: 110, x2: 300, y2: 164, dashed: true },
        { x1: 182, y1: 110, x2: 182, y2: 164, dashed: true },
      ],
    },
  },
  {
    index: "04",
    title: "RECONSTRUÇÃO DE PLATAFORMA LEGADA",
    client: "MERIDIANO SAÚDE / PLATAFORMA CLÍNICA",
    stack: ["TYPESCRIPT", "NEXT.JS", "GRAPHQL", "POSTGRES"],
    result: "99.99%",
    resultLabel: "UPTIME",
    year: "2024",
    sector: "SAÚDE",
    duration: "26 SEMANAS",
    role: "ARQUITETURA + FRONTEND LEAD",
    problem:
      "A plataforma clínica rodava em uma stack sem manutenção, com sessões frágeis e telas que travavam em horário de pico. Nenhuma migração podia interromper o atendimento.",
    architecture: [
      "BFF GraphQL como camada de composição e contrato.",
      "Frontend Next.js com renderização incremental.",
      "Migração de dados com shadow reads e validação.",
      "Cutover zero-downtime controlado por feature flags.",
    ],
    diagram: {
      note: "SHADOW READS / FEATURE FLAGS / ZERO DOWNTIME",
      nodes: [
        { x: 18, y: 58, w: 112, h: 50, label: "MONOLITH", sub: "LEGACY / SEM SLA" },
        { x: 18, y: 164, w: 112, h: 44, label: "AUTH LEGACY", sub: "SESSÃO FRÁGIL" },
        { x: 172, y: 108, w: 126, h: 54, label: "BFF GRAPHQL", sub: "CONTRATO / CACHE", accent: true },
        { x: 338, y: 58, w: 124, h: 50, label: "WEB / NEXT.JS", sub: "APP ROUTER / RSC" },
        { x: 338, y: 164, w: 124, h: 44, label: "CUTOVER", sub: "FLAGS / ROLLBACK" },
        {
          x: 18,
          y: 216,
          w: 444,
          h: 36,
          label: "MIGRAÇÃO VALIDADA",
          sub: "SHADOW READS / DIFF / RECONCILIAÇÃO",
        },
      ],
      links: [
        { x1: 130, y1: 84, x2: 172, y2: 120, accent: true },
        { x1: 130, y1: 186, x2: 172, y2: 150 },
        { x1: 298, y1: 120, x2: 338, y2: 84, accent: true },
        { x1: 298, y1: 150, x2: 338, y2: 186, dashed: true },
        { x1: 130, y1: 236, x2: 172, y2: 164, dashed: true },
      ],
    },
  },
  {
    index: "05",
    title: "MOTOR DE DECISÃO COM AGENTES",
    client: "NOVA ROTA / AQUISIÇÃO",
    stack: ["PYTHON", "RAY", "REDIS", "LLM"],
    result: "+38%",
    resultLabel: "CONVERSÃO",
    year: "2026",
    sector: "EDTECH",
    duration: "12 SEMANAS",
    role: "ARQUITETURA + PESQUISA APLICADA",
    problem:
      "A priorização de leads era estática e ignorava sinais de intenção em tempo real. O time comercial recebia listas longas demais para operar.",
    architecture: [
      "Stream de sinais comportamentais e contexto de conta.",
      "Runtime de agentes com ferramentas isoladas.",
      "Memória de decisão em Redis com TTL por estágio.",
      "Avaliação offline antes de rollout progressivo.",
    ],
    diagram: {
      note: "SINAIS / AGENTES / AVALIAÇÃO / ROLLOUT",
      nodes: [
        { x: 18, y: 58, w: 112, h: 50, label: "SIGNAL STREAM", sub: "PRODUCT / CRM" },
        { x: 170, y: 58, w: 132, h: 50, label: "AGENT RUNTIME", sub: "TOOLS / POLICY", accent: true },
        { x: 338, y: 58, w: 124, h: 50, label: "TOOL LAYER", sub: "ISOLATED / RETRY" },
        { x: 338, y: 164, w: 124, h: 44, label: "DECISION", sub: "RANK / NEXT ACTION" },
        { x: 170, y: 164, w: 132, h: 44, label: "MEMORY", sub: "REDIS / TTL" },
        {
          x: 18,
          y: 216,
          w: 444,
          h: 36,
          label: "AVALIAÇÃO CONTÍNUA",
          sub: "OFFLINE EVAL / GUARDRAILS / ROLLOUT",
        },
      ],
      links: [
        { x1: 130, y1: 83, x2: 170, y2: 83 },
        { x1: 302, y1: 83, x2: 338, y2: 83, accent: true },
        { x1: 400, y1: 108, x2: 400, y2: 164 },
        { x1: 236, y1: 108, x2: 236, y2: 164, dashed: true },
        { x1: 302, y1: 186, x2: 338, y2: 186, dashed: true },
      ],
    },
  },
];

export default function Projects() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const hoverTimer = useRef<number | null>(null);
  const lastScroll = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      lastScroll.current = performance.now();
      if (hoverTimer.current) {
        window.clearTimeout(hoverTimer.current);
        hoverTimer.current = null;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    };
  }, []);

  const hoverProject = (index: number) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (hoverTimer.current) window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => {
      if (performance.now() - lastScroll.current > 180) setOpen(index);
    }, 160);
  };

  const cancelHover = () => {
    if (hoverTimer.current) {
      window.clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  return (
    <section
      id="projetos"
      className="relative border-b border-bone/15 bg-ink/40 py-20 md:py-28"
    >
      <div className="shell">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-bone/15 pb-3">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] text-signal">[ 01 ]</span>
            <span className="eyebrow text-bone/55">PROJETOS</span>
          </div>
          <div className="flex items-center gap-5">
            <span className="eyebrow text-bone/30">05 CASOS / 2024—2026</span>
            <span className="hidden h-3 w-px bg-bone/15 sm:block" />
            <span className="eyebrow text-bone/30">ÍNDICE TÉCNICO</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-5 gap-y-8 pb-12 pt-10 md:pb-16 md:pt-14">
          <Reveal className="col-span-12 lg:col-span-8">
            <h2 className="display-title text-[clamp(2.7rem,6.8vw,6.5rem)] text-bone">
              PROJETOS
              <br />
              ENTREGUES<span className="text-signal">.</span>
            </h2>
          </Reveal>
          <Reveal
            className="col-span-12 flex items-end lg:col-span-4 lg:justify-end"
            delay={0.08}
          >
            <p className="max-w-sm text-[11px] leading-[1.9] text-bone/60 lg:text-right">
              Sistemas em produção, decisões de arquitetura e resultados
              mensuráveis. Selecione um caso para inspecionar o problema, a
              solução aplicada e o blueprint.
            </p>
          </Reveal>
        </div>

        <Reveal className="border-t border-bone/15" y={28}>
          <div className="hidden items-center gap-5 border-b border-bone/15 bg-ink/80 px-4 py-2.5 font-mono text-[8px] tracking-[0.14em] text-bone/40 md:grid md:grid-cols-[3rem_minmax(0,1.65fr)_minmax(0,1fr)_12rem_2rem]">
            <span>ÍND.</span>
            <span>PROJETO / CLIENTE</span>
            <span>STACK</span>
            <span className="text-right">RESULTADO</span>
            <span className="text-right">ABRIR</span>
          </div>

          <div className="bg-ink/80">
            {projects.map((project, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={project.index}
                  className={`group border-b border-bone/15 transition-colors duration-300 ${
                    isOpen ? "bg-bone/[0.035]" : "hover:bg-bone/[0.025]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`project-panel-${project.index}`}
                      onMouseEnter={() => hoverProject(index)}
                      onMouseLeave={cancelHover}
                      onClick={() => {
                        cancelHover();
                        setOpen(isOpen ? null : index);
                      }}
                      className="grid w-full grid-cols-[2rem_minmax(0,1fr)_2rem] items-start gap-x-3 gap-y-4 px-3 py-5 text-left md:grid-cols-[3rem_minmax(0,1.65fr)_minmax(0,1fr)_12rem_2rem] md:items-center md:gap-5 md:px-4 md:py-7"
                    >
                      <span
                        className={`font-mono text-[10px] transition-colors duration-300 ${
                          isOpen ? "text-signal" : "text-bone/40 group-hover:text-signal/80"
                        }`}
                      >
                        {project.index}
                      </span>

                      <span className="block min-w-0">
                        <span className="block font-display text-[15px] font-semibold leading-[1.15] tracking-[-0.025em] text-bone transition-transform duration-300 md:text-[clamp(1.05rem,1.7vw,1.6rem)] md:group-hover:translate-x-1">
                          {project.title}
                        </span>
                        <span className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-2">
                          <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-bone/30 md:text-[9px]">
                            {project.client}
                          </span>
                          <span className="hidden h-2.5 w-px bg-bone/15 md:block" />
                          <span className="font-mono text-[9px] text-signal md:hidden">
                            {project.result} {project.resultLabel}
                          </span>
                        </span>
                        <span className="mt-3 flex flex-wrap gap-1.5 md:hidden">
                          {project.stack.map((item) => (
                            <span
                              key={item}
                              className="border border-bone/15 px-1.5 py-1 font-mono text-[8px] leading-none text-bone/60"
                            >
                              {item}
                            </span>
                          ))}
                        </span>
                      </span>

                      <span className="project-tags hidden flex-wrap gap-1.5 md:flex">
                        {project.stack.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </span>

                      <span className="hidden text-right md:block">
                        <span className="block font-display text-[clamp(1.2rem,2vw,1.8rem)] font-semibold leading-none tracking-[-0.03em] text-signal">
                          {project.result}
                        </span>
                        <span className="mt-1 block font-mono text-[8px] tracking-[0.12em] text-bone/30">
                          {project.resultLabel}
                        </span>
                      </span>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: reduce ? 0 : 0.3, ease: [0.76, 0, 0.24, 1] }}
                        className="justify-self-end font-mono text-[18px] leading-none text-bone/50 group-hover:text-signal"
                      >
                        +
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        key="panel"
                        id={`project-panel-${project.index}`}
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? undefined : { height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.55, ease: [0.76, 0, 0.24, 1] },
                          opacity: { duration: 0.28, delay: 0.05 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 border-t border-bone/10 px-3 py-8 md:px-4 md:py-10 lg:grid-cols-12 lg:gap-6">
                          <div className="lg:col-span-3">
                            <h4 className="eyebrow text-signal">O PROBLEMA</h4>
                            <p className="mt-3 text-[11.5px] leading-[1.9] text-bone/65">
                              {project.problem}
                            </p>
                            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-bone/10 pt-4">
                              {[
                                { label: "ANO", value: project.year },
                                { label: "SETOR", value: project.sector },
                                { label: "DURAÇÃO", value: project.duration },
                                { label: "PAPEL", value: project.role },
                              ].map((item) => (
                                <div key={item.label}>
                                  <dt className="font-mono text-[8px] tracking-[0.12em] text-bone/25">
                                    {item.label}
                                  </dt>
                                  <dd className="mt-1 font-mono text-[9px] leading-[1.5] text-bone/70">
                                    {item.value}
                                  </dd>
                                </div>
                              ))}
                            </dl>
                          </div>

                          <div className="lg:col-span-4">
                            <h4 className="eyebrow text-signal">A ARQUITETURA APLICADA</h4>
                            <ul className="mt-3 border-t border-bone/10">
                              {project.architecture.map((item, itemIndex) => (
                                <li
                                  key={item}
                                  className="flex gap-3 border-b border-bone/10 py-3 text-[11px] leading-[1.7] text-bone/65"
                                >
                                  <span className="mt-0.5 font-mono text-[8px] text-bone/25">
                                    {String(itemIndex + 1).padStart(2, "0")}
                                  </span>
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                            <a
                              href="#contato"
                              className="group mt-5 inline-flex items-center gap-2 font-mono text-[9px] tracking-[0.12em] text-bone/60 transition-colors hover:text-signal"
                            >
                              DISCUTIR ARQUITETURA SEMELHANTE
                              <span className="transition-transform duration-300 group-hover:translate-x-1">
                                -&gt;
                              </span>
                            </a>
                          </div>

                          <div className="lg:col-span-5">
                            <h4 className="eyebrow mb-3 text-bone/30">BLUEPRINT TÉCNICO</h4>
                            <SystemDiagram spec={project.diagram} code={`0${index + 1}`} />
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[8px] tracking-[0.1em] text-bone/25">
            * MÉTRICAS MEDIDAS EM PRODUÇÃO / DETALHES ADICIONAIS SOB NDA
          </span>
          <span className="font-mono text-[8px] tracking-[0.1em] text-bone/25">
            <span className="hidden md:inline">PASSE O MOUSE OU CLIQUE PARA EXPANDIR</span>
            <span className="md:hidden">TOQUE PARA EXPANDIR</span>
          </span>
        </div>
      </div>
    </section>
  );
}
