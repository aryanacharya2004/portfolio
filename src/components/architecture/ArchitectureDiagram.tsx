import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { ProjectArchitectureEdge, ProjectArchitectureNode } from '@/types';
import { cn } from '@/utils/cn';

interface ArchitectureDiagramProps {
  nodes: ProjectArchitectureNode[];
  edges: ProjectArchitectureEdge[];
  summary?: string;
  compact?: boolean;
}

const LAYER_STYLES: Record<
  ProjectArchitectureNode['layer'],
  { label: string; badge: string; stroke: string }
> = {
  client: {
    label: 'Client',
    badge: 'text-accent-secondary border-accent-secondary/35 bg-accent-secondary/10',
    stroke: 'var(--color-accent-secondary)',
  },
  gateway: {
    label: 'Gateway',
    badge: 'text-accent border-accent/35 bg-accent/10',
    stroke: 'var(--color-accent)',
  },
  service: {
    label: 'Backend Service',
    badge: 'text-fg border-line-strong bg-bg-elevated',
    stroke: 'var(--color-accent)',
  },
  data: {
    label: 'Data Store',
    badge: 'text-emerald-400 border-emerald-400/30 bg-emerald-400/10',
    stroke: '#34d399',
  },
  external: {
    label: 'Integration',
    badge: 'text-amber-400 border-amber-400/30 bg-amber-400/10',
    stroke: '#fbbf24',
  },
};

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  nodes,
  edges,
  summary,
  compact = false,
}) => {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  const isConnected = (nodeId: string) => {
    if (!selected) return true;
    if (nodeId === selected.id) return true;
    return edges.some(
      (e) =>
        (e.from === selected.id && e.to === nodeId) ||
        (e.to === selected.id && e.from === nodeId)
    );
  };

  return (
    <div className="rounded-3xl border border-line bg-bg-secondary p-4 sm:p-6 lg:p-8">
      {summary && (
        <p className="mb-5 max-w-3xl text-sm leading-relaxed text-fg-muted">{summary}</p>
      )}

      <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr] lg:items-start">
        {/* Interactive SVG Canvas */}
        <div className="overflow-x-auto rounded-2xl border border-line bg-bg p-3">
          <div className="min-w-[600px]">
            <svg
              viewBox="0 0 800 420"
              className="h-auto w-full"
              role="img"
              aria-label="Interactive system architecture diagram"
            >
              <defs>
                <pattern id="archGrid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="var(--color-border)"
                    strokeWidth="0.6"
                  />
                </pattern>
                <marker
                  id="arrowActive"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-accent-secondary)" />
                </marker>
                <marker
                  id="arrowMuted"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--color-text-subtle)" />
                </marker>
              </defs>

              <rect width="800" height="420" fill="url(#archGrid)" rx="12" />

              {/* Edges */}
              {edges.map((edge, idx) => {
                const from = nodeMap.get(edge.from);
                const to = nodeMap.get(edge.to);
                if (!from || !to) return null;
                const active = selected && (edge.from === selected.id || edge.to === selected.id);
                const mx = (from.x + to.x) / 2;
                const my = (from.y + to.y) / 2 - 10;
                const pathD = `M ${from.x} ${from.y} Q ${mx} ${my} ${to.x} ${to.y}`;

                return (
                  <g key={`${edge.from}-${edge.to}-${idx}`}>
                    <path
                      d={pathD}
                      fill="none"
                      stroke={active ? 'var(--color-accent-secondary)' : 'var(--color-border-strong)'}
                      strokeWidth={active ? 2 : 1.25}
                      strokeDasharray={edge.dashed || active ? '6 6' : undefined}
                      className={active ? 'animate-dash-flow' : undefined}
                      markerEnd={active ? 'url(#arrowActive)' : 'url(#arrowMuted)'}
                      opacity={active ? 1 : 0.45}
                    />
                    {edge.label && !compact && (
                      <text
                        x={mx}
                        y={my - 4}
                        textAnchor="middle"
                        className="fill-fg-subtle text-[9px] font-mono"
                        opacity={active ? 1 : 0.55}
                      >
                        {edge.label}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Nodes */}
              {nodes.map((node) => {
                const isSelected = selected?.id === node.id;
                const connected = isConnected(node.id);
                const style = LAYER_STYLES[node.layer];
                const w = 138;
                const h = 58;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x - w / 2}, ${node.y - h / 2})`}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${node.label}: ${node.sublabel}`}
                    className="cursor-pointer outline-none"
                    style={{ opacity: connected ? 1 : 0.42, transition: 'opacity 0.25s ease' }}
                  >
                    <rect
                      width={w}
                      height={h}
                      rx="12"
                      fill={isSelected ? 'var(--color-surface-elevated)' : 'var(--color-surface)'}
                      stroke={isSelected ? style.stroke : 'var(--color-border-strong)'}
                      strokeWidth={isSelected ? 2 : 1}
                    />
                    <circle cx="14" cy="18" r="3.5" fill={style.stroke} />
                    <text
                      x="25"
                      y="22"
                      className="fill-fg text-[11.5px] font-semibold"
                      style={{ fontFamily: 'Space Grotesk, system-ui, sans-serif' }}
                    >
                      {node.label}
                    </text>
                    <text
                      x="14"
                      y="42"
                      className="fill-fg-muted text-[9.5px]"
                      style={{ fontFamily: 'JetBrains Mono, monospace' }}
                    >
                      {node.sublabel}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Selected Node Details Panel */}
        <div className="flex flex-col gap-4 rounded-2xl border border-line bg-bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-fg-subtle">
              Component Inspector
            </span>
            {selected && (
              <span
                className={cn(
                  'rounded-md border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                  LAYER_STYLES[selected.layer].badge
                )}
              >
                {LAYER_STYLES[selected.layer].label}
              </span>
            )}
          </div>

          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div>
                  <h4 className="font-display text-xl font-semibold text-fg">{selected.label}</h4>
                  <p className="mt-1 font-mono text-xs text-accent-secondary">{selected.sublabel}</p>
                </div>

                <p className="text-sm leading-relaxed text-fg-muted">{selected.description}</p>

                {selected.tech && selected.tech.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {selected.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-line bg-bg-secondary px-2 py-1 font-mono text-[11px] text-fg-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-auto border-t border-line pt-4">
            <p className="text-[11px] font-mono text-fg-subtle">
              Select any node in the diagram (or press Enter) to inspect its connections and role.
            </p>
          </div>
        </div>
      </div>

      {/* Screen-reader accessible text alternative */}
      <ul className="sr-only">
        {nodes.map((n) => (
          <li key={n.id}>
            {n.label} ({n.sublabel}): {n.description}
          </li>
        ))}
      </ul>
    </div>
  );
};
