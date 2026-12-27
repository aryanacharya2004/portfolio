import React from 'react';
import { Layers, Server, Link2, ShieldCheck, Database, Radio, CheckCircle2, Rocket } from 'lucide-react';
import { profile } from '@/data/profile';
import { ArchitectureDiagram } from '@/components/architecture/ArchitectureDiagram';
import type { ProjectArchitectureEdge, ProjectArchitectureNode } from '@/types';
import { RevealBlock } from '@/components/animations/RevealText';

const PILLAR_ICONS = [Layers, Server, Link2, ShieldCheck, Database, Radio, CheckCircle2, Rocket];

const TELEMEDICINE_NODES: ProjectArchitectureNode[] = [
  {
    id: 'patient-client',
    label: 'Patient Portal',
    sublabel: 'Responsive Web UI',
    layer: 'client',
    description:
      'Public and patient-facing web interface for doctor discovery, booking consultations, managing appointments, and accessing online visits.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    x: 110,
    y: 110,
  },
  {
    id: 'doctor-client',
    label: 'Doctor & Admin',
    sublabel: 'Role-Based Portals',
    layer: 'client',
    description:
      'Separate dashboards for verified doctors and platform administrators to review schedules, consultations, users, and operational records.',
    tech: ['Role-Based UI', 'Ajax', 'DataTables'],
    x: 110,
    y: 300,
  },
  {
    id: 'web-gateway',
    label: 'HTTPS / Routing',
    sublabel: 'Web Server & Sessions',
    layer: 'gateway',
    description:
      'Routes requests to application controllers with session checks, CSRF protection, and input validation before reaching business logic.',
    tech: ['HTTP/REST', 'Sessions', 'Auth Guards'],
    x: 310,
    y: 205,
  },
  {
    id: 'core-backend',
    label: 'Application Core',
    sublabel: 'MVC Backend Services',
    layer: 'service',
    description:
      'Handles user registration, appointment workflows, doctor listings, consultation state transitions, and transactional business rules.',
    tech: ['PHP', 'CodeIgniter MVC', 'REST APIs'],
    x: 500,
    y: 205,
  },
  {
    id: 'database',
    label: 'Relational DB',
    sublabel: 'MySQL / SQL Storage',
    layer: 'data',
    description:
      'Stores user accounts, profiles, appointments, transaction logs, and institutional records with relational integrity and pagination.',
    tech: ['MySQL', 'SQL', 'Transactions'],
    x: 690,
    y: 110,
  },
  {
    id: 'realtime-comms',
    label: 'Real-Time Layer',
    sublabel: 'Video, Chat & Alerts',
    layer: 'external',
    description:
      'Integration layer supporting consultation chat, file sharing, live video consultations, and user notifications across connected portals.',
    tech: ['WebSockets', 'Video API', 'Notifications'],
    x: 690,
    y: 225,
  },
  {
    id: 'payments-media',
    label: 'Payments & Media',
    sublabel: 'Settlements & Files',
    layer: 'external',
    description:
      'Handles checkout verification, wallet settlements, withdrawals, and shared consultation media storage workflows.',
    tech: ['Payment API', 'Media Storage'],
    x: 690,
    y: 340,
  },
];

const TELEMEDICINE_EDGES: ProjectArchitectureEdge[] = [
  { from: 'patient-client', to: 'web-gateway', label: 'HTTPS' },
  { from: 'doctor-client', to: 'web-gateway', label: 'HTTPS / Ajax' },
  { from: 'web-gateway', to: 'core-backend', label: 'Routed' },
  { from: 'core-backend', to: 'database', label: 'SQL' },
  { from: 'core-backend', to: 'realtime-comms', label: 'Events', dashed: true },
  { from: 'core-backend', to: 'payments-media', label: 'Webhooks', dashed: true },
];

export const ArchitectureSection: React.FC = () => {
  return (
    <section id="architecture" className="relative border-t border-line bg-bg-secondary py-24 lg:py-32">
      <div className="section-container">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <RevealBlock>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent-secondary">
              05 / Engineering & Architecture
            </p>
            <h2 className="mt-4 font-display text-section font-bold text-fg">
              How I Think About Systems
            </h2>
          </RevealBlock>
          <RevealBlock delay={0.1}>
            <p className="max-w-md text-sm leading-relaxed text-fg-muted">
              Click any component in the conceptual telemedicine architecture below to see how user
              portals, routing, backend services, databases, and external integrations fit together.
            </p>
          </RevealBlock>
        </div>

        <RevealBlock>
          <ArchitectureDiagram
            nodes={TELEMEDICINE_NODES}
            edges={TELEMEDICINE_EDGES}
            summary="System architecture illustrating how a multi-role telemedicine platform connects patients, doctors, and admins through an MVC backend to relational storage, real-time consultation services, and payment/media layers."
          />
        </RevealBlock>

        {/* 8 Engineering pillars */}
        <div className="mt-14 grid gap-x-8 gap-y-10 border-t border-line pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {profile.engineeringPillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <RevealBlock key={pillar.id} delay={idx * 0.04} className="space-y-3">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-bg-surface text-accent-secondary">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="font-display text-base font-semibold text-fg">{pillar.title}</h3>
                <p className="text-sm leading-relaxed text-fg-muted">{pillar.detail}</p>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
};
