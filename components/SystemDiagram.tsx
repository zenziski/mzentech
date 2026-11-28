"use client";

import { useId } from "react";

export type DiagramNode = {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  accent?: boolean;
};

export type DiagramLink = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  accent?: boolean;
  dashed?: boolean;
};

export type DiagramSpec = {
  nodes: DiagramNode[];
  links: DiagramLink[];
  note: string;
};

type SystemDiagramProps = {
  spec: DiagramSpec;
  code: string;
};

export default function SystemDiagram({ spec, code }: SystemDiagramProps) {
  const rawId = useId();
  const arrowId = `arrow-${rawId.replace(/:/g, "")}`;
  const accentArrowId = `arrow-accent-${rawId.replace(/:/g, "")}`;

  return (
    <figure className="relative border border-bone/15 bg-ink/55">
      <div className="flex items-center justify-between border-b border-bone/10 px-3 py-2">
        <span className="font-mono text-[8px] tracking-[0.12em] text-bone/40">
          VISÃO GERAL / {code}
        </span>
        <span className="font-mono text-[8px] text-bone/25">mzen.systems</span>
      </div>

      <div className="diagram-grid relative px-2 pb-2 pt-1">
        <svg
          viewBox="0 0 480 280"
          role="img"
          aria-label="Esquema simples de como o projeto funciona"
          className="w-full"
        >
          <defs>
            <marker
              id={arrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#F4F4F4" opacity="0.55" />
            </marker>
            <marker
              id={accentArrowId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="5"
              markerHeight="5"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF4500" />
            </marker>
          </defs>

          {spec.links.map((link, index) => {
            const midX = (link.x1 + link.x2) / 2;
            const path = `M ${link.x1} ${link.y1} L ${midX} ${link.y1} L ${midX} ${link.y2} L ${link.x2} ${link.y2}`;
            return (
              <path
                key={`${link.x1}-${link.y1}-${index}`}
                d={path}
                fill="none"
                stroke={link.accent ? "#FF4500" : "#F4F4F4"}
                strokeOpacity={link.accent ? 0.9 : 0.28}
                strokeWidth={link.accent ? 1.2 : 0.85}
                markerEnd={`url(#${link.accent ? accentArrowId : arrowId})`}
                className={link.dashed || link.accent ? "flow-line" : undefined}
              />
            );
          })}

          {spec.links.map((link, index) => (
            <rect
              key={`node-${index}`}
              x={link.x1 - 1.5}
              y={link.y1 - 1.5}
              width="3"
              height="3"
              fill={link.accent ? "#FF4500" : "#F4F4F4"}
              opacity={link.accent ? 1 : 0.4}
            />
          ))}

          {spec.nodes.map((node) => (
            <g key={node.label}>
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                fill={node.accent ? "#FF4500" : "#0A0A0A"}
                fillOpacity={node.accent ? 1 : 0.75}
                stroke={node.accent ? "#FF4500" : "#F4F4F4"}
                strokeOpacity={node.accent ? 1 : 0.4}
                strokeWidth="0.9"
              />
              <text
                x={node.x + 9}
                y={node.sub ? node.y + node.h / 2 - 4 : node.y + node.h / 2 + 3.5}
                fill={node.accent ? "#0A0A0A" : "#F4F4F4"}
                fillOpacity={node.accent ? 0.88 : 0.85}
                fontSize="10"
                fontFamily="var(--font-jetbrains), monospace"
                letterSpacing=".06em"
              >
                {node.label}
              </text>
              {node.sub ? (
                <text
                  x={node.x + 9}
                  y={node.y + node.h / 2 + 9.5}
                  fill={node.accent ? "#0A0A0A" : "#F4F4F4"}
                  fillOpacity={node.accent ? 0.62 : 0.55}
                  fontSize="7"
                  fontFamily="var(--font-jetbrains), monospace"
                  letterSpacing=".08em"
                >
                  {node.sub}
                </text>
              ) : null}
              <path
                d={`M ${node.x + node.w - 10} ${node.y + 7} h 4 v 4`}
                stroke={node.accent ? "#0A0A0A" : "#F4F4F4"}
                strokeOpacity={node.accent ? 0.5 : 0.3}
                strokeWidth=".8"
                fill="none"
              />
            </g>
          ))}

          <text
            x="16"
            y="264"
            fill="#F4F4F4"
            fillOpacity=".32"
            fontSize="7"
            fontFamily="var(--font-jetbrains), monospace"
            letterSpacing=".1em"
          >
            {spec.note}
          </text>
          <text
            x="464"
            y="264"
            textAnchor="end"
            fill="#F4F4F4"
            fillOpacity=".22"
            fontSize="7"
            fontFamily="var(--font-jetbrains), monospace"
            letterSpacing=".1em"
          >
            PROD / 2026
          </text>
          <path d="M 16 272 H 464" stroke="#F4F4F4" strokeOpacity=".1" strokeWidth=".7" />
        </svg>
      </div>
    </figure>
  );
}
