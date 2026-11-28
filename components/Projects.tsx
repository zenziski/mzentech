"use client";

import { useState } from "react";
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
    title: "ATENDIMENTO INTELIGENTE QUE CUSTA MENOS",
    client: "MBRF / ATENDIMENTO",
    stack: ["NODE.JS", "REDIS", "AZURE", "LLM"],
    result: "-45%",
    resultLabel: "CUSTO MENSAL",
    year: "2026",
    sector: "SERVIÇOS",
    duration: "14 SEMANAS",
    role: "PLANEJAMENTO + EXECUÇÃO",
    problem:
      "O atendimento repetia comandos e usava os modelos mais caros em toda conversa. Sem controle nem acompanhamento, o custo crescia mais rápido que o número de clientes atendidos.",
    architecture: [
      "Um único ponto de entrada que escolhe o modelo mais barato para cada caso.",
      "Memória das conversas para não repetir trabalho e responder mais rápido.",
      "Estrutura que continua funcionando mesmo se uma parte falhar.",
      "Acompanhamento de custo e tempo de cada conversa em tempo real.",
    ],
    diagram: {
      note: "ESCOLHA INTELIGENTE / MEMÓRIA / SEM PARAR",
      nodes: [
        { x: 18, y: 58, w: 104, h: 46, label: "CANAIS", sub: "WEB / WHATSAPP" },
        { x: 150, y: 58, w: 112, h: 46, label: "ENTRADA", sub: "ACESSO / SEGURANÇA" },
        { x: 290, y: 58, w: 172, h: 46, label: "CÉREBRO", sub: "DECIDE O CAMINHO", accent: true },
        { x: 150, y: 164, w: 112, h: 44, label: "MEMÓRIA", sub: "HISTÓRICO / CACHE" },
        { x: 290, y: 164, w: 172, h: 44, label: "ESCOLHE A IA", sub: "MAIS BARATA / RESERVA" },
        {
          x: 18,
          y: 216,
          w: 444,
          h: 36,
          label: "ACOMPANHAMENTO",
          sub: "CUSTO / TEMPO POR CONVERSA",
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
    title: "DA COTAÇÃO À MEDIÇÃO, SEM PLANILHAS",
    client: "LIGARE / GESTÃO DE OBRAS",
    stack: ["NODE.JS", "NESTJS", "MONGODB", "REACT", "TYPESCRIPT", "AWS S3"],
    result: "27",
    resultLabel: "MÓDULOS INTEGRADOS",
    year: "2026",
    sector: "CONSTRUÇÃO CIVIL",
    duration: "ENTREGA CONTÍNUA",
    role: "PLANEJAMENTO + EXECUÇÃO",
    problem:
      "Construtoras administravam orçamento, compras, diário de obra, medição e financeiro em planilhas separadas. Os dados não conversavam, não havia isolamento por empresa e faltava rastreabilidade entre o que foi cotado, executado e pago.",
    architecture: [
      "Base multitenant com isolamento por empresa em todas as consultas, agregações e arquivos.",
      "Autenticação própria, sessões revogáveis, 2FA e RBAC por papel.",
      "Núcleo financeiro e físico: livro diário como fonte do saldo, DRE, fluxo de caixa, medições e cronograma por itens.",
      "Operação conectada: cotações no Kanban, portal do cliente, relatório de materiais, importação XLS/XLSX/CSV, auditoria e cobrança via Asaas.",
    ],
    diagram: {
      note: "MULTITENANT / FINANCEIRO / MEDIÇÃO",
      nodes: [
        { x: 18, y: 58, w: 140, h: 46, label: "API", sub: "NESTJS / JWT" },
        { x: 184, y: 58, w: 278, h: 46, label: "ACESSO", sub: "RBAC / 2FA / SESSÃO" },
        { x: 150, y: 138, w: 112, h: 44, label: "DADOS", sub: "MONGODB / TENANT" },
        { x: 290, y: 138, w: 172, h: 44, label: "NÚCLEO", sub: "OBRAS / FINANCEIRO / MEDIÇÃO", accent: true },
        {
          x: 18,
          y: 208,
          w: 444,
          h: 46,
          label: "INTEGRAÇÕES",
          sub: "ASAAS / S3 / IMPORT XLSX / AUDITORIA",
        },
      ],
      links: [
        { x1: 158, y1: 81, x2: 184, y2: 81 },
        { x1: 206, y1: 104, x2: 206, y2: 138 },
        { x1: 376, y1: 104, x2: 376, y2: 138, accent: true },
        { x1: 206, y1: 182, x2: 206, y2: 208, dashed: true },
        { x1: 376, y1: 182, x2: 376, y2: 208, dashed: true },
      ],
    },
  }
];

export default function Projects() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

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
            <span className="eyebrow text-bone/30">02 CASOS / 2026</span>
            <span className="hidden h-3 w-px bg-bone/15 sm:block" />
            <span className="eyebrow text-bone/30">CASOS REAIS</span>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-x-5 gap-y-8 pb-12 pt-10 md:pb-16 md:pt-14">
          <Reveal className="col-span-12 lg:col-span-8">
            <h2 className="display-title text-[clamp(2.7rem,6.8vw,6.5rem)] text-bone">
              RESULTADOS
              <br />
              REAIS<span className="text-signal">.</span>
            </h2>
          </Reveal>
          <Reveal
            className="col-span-12 flex items-end lg:col-span-4 lg:justify-end"
            delay={0.08}
          >
            <p className="max-w-sm text-[11px] leading-[1.9] text-bone/60 lg:text-right">
              Projetos reais, com números que mudaram o jogo. Abra um caso para
              ver o problema que existia, o que fizemos e como o resultado foi
              conquistado.
            </p>
          </Reveal>
        </div>

        <Reveal className="border-t border-bone/15" y={28}>
          <div className="hidden items-center gap-5 border-b border-bone/15 bg-ink/80 px-4 py-2.5 font-mono text-[8px] tracking-[0.14em] text-bone/40 md:grid md:grid-cols-[3rem_minmax(0,1.65fr)_minmax(0,1fr)_12rem_2rem]">
            <span>ÍND.</span>
            <span>PROJETO / CLIENTE</span>
            <span>TECNOLOGIAS</span>
            <span className="text-right">RESULTADO</span>
            <span className="text-right">ABRIR</span>
          </div>

          <div className="bg-ink/80">
            {projects.map((project, index) => {
              const isOpen = open === index;
              return (
                <div
                  key={project.index}
                  className={`group border-b border-bone/15 transition-colors duration-300 ${isOpen ? "bg-bone/[0.035]" : "hover:bg-bone/[0.025]"
                    }`}
                >
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`project-panel-${project.index}`}
                      onClick={() => {
                        setOpen(isOpen ? null : index);
                      }}
                      className="grid w-full grid-cols-[2rem_minmax(0,1fr)_2rem] items-start gap-x-3 gap-y-4 px-3 py-5 text-left md:grid-cols-[3rem_minmax(0,1.65fr)_minmax(0,1fr)_12rem_2rem] md:items-center md:gap-5 md:px-4 md:py-7"
                    >
                      <span
                        className={`font-mono text-[10px] transition-colors duration-300 ${isOpen ? "text-signal" : "text-bone/40 group-hover:text-signal/80"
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
                            <h4 className="eyebrow text-signal">O QUE FIZEMOS</h4>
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
                              QUERO UM RESULTADO PARECIDO
                              <span className="transition-transform duration-300 group-hover:translate-x-1">
                                -&gt;
                              </span>
                            </a>
                          </div>

                          <div className="lg:col-span-5">
                            <h4 className="eyebrow mb-3 text-bone/30">COMO FUNCIONA</h4>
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
            * RESULTADOS MEDIDOS EM PRODUÇÃO / DETALHES SOB CONFIDENCIALIDADE
          </span>
          <span className="font-mono text-[8px] tracking-[0.1em] text-bone/25">
            <span className="hidden md:inline">CLIQUE PARA EXPANDIR</span>
            <span className="md:hidden">TOQUE PARA EXPANDIR</span>
          </span>
        </div>
      </div>
    </section>
  );
}
