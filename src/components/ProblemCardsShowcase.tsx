import { useState, type ReactNode } from 'react';
import { FlexIcon, type FlexIconName } from './FlexIcon';
import { ScrollReveal, ScrollStagger, ScrollStaggerItem } from './ScrollReveal';

type ComparisonMode = 'with' | 'before';

interface ProblemCardItem {
  index: string;
  dimension: string;
  title: string;
  description: string;
  icon: FlexIconName;
  renderUiSvg: () => ReactNode;
}

function VerticalSolverBars({
  y,
  activeCount,
  totalCount = 48,
  activeColor = '#FF5A26',
  inactiveColor = '#3A3A42',
}: {
  y: number;
  activeCount: number;
  totalCount?: number;
  activeColor?: string;
  inactiveColor?: string;
}) {
  return (
    <g>
      {Array.from({ length: totalCount }, (_, index) => {
        const isActive = index < activeCount;
        return (
          <rect
            key={index}
            x={44 + index * 7}
            y={y}
            width="3"
            height="16"
            rx="1.5"
            fill={isActive ? activeColor : inactiveColor}
          />
        );
      })}
    </g>
  );
}

function MultiSiteSolverUiSvg() {
  return (
    <svg
      viewBox="0 0 420 278"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <defs>
        <linearGradient id="solver-bottom-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0" />
          <stop offset="48%" stopColor="#141414" stopOpacity="0.45" />
          <stop offset="84%" stopColor="#141414" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#141414" stopOpacity="1" />
        </linearGradient>
        <filter id="solver-card-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect
        x="44"
        y="12"
        width="332"
        height="204"
        rx="12"
        fill="#18181A"
        stroke="rgba(255,90,38,0.16)"
        opacity="0.85"
      />

      <g filter="url(#solver-card-shadow)">
        <rect
          x="24"
          y="26"
          width="372"
          height="248"
          rx="14"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.1)"
        />
        <line
          x1="40"
          y1="26.5"
          x2="380"
          y2="26.5"
          stroke="rgba(255,255,255,0.18)"
          strokeLinecap="round"
        />

        <text
          x="44"
          y="53"
          fill="#F4F4F5"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Multi-Site Solver
        </text>
        <circle cx="345" cy="49" r="3" fill="#FF5A26" />
        <text
          x="376"
          y="53"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          1.2s
        </text>

        <line x1="24" y1="68" x2="396" y2="68" stroke="rgba(255,255,255,0.06)" />

        <rect
          x="44"
          y="82"
          width="332"
          height="36"
          rx="9"
          fill="#131315"
          stroke="rgba(255,255,255,0.08)"
        />
        <text
          x="58"
          y="104"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Network Feasibility
        </text>
        <rect
          x="304"
          y="89"
          width="64"
          height="22"
          rx="6"
          fill="rgba(255,90,38,0.14)"
          stroke="rgba(255,90,38,0.35)"
        />
        <text
          x="336"
          y="103.5"
          textAnchor="middle"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Optimal
        </text>

        <text
          x="44"
          y="138"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Plants
        </text>
        <text
          x="376"
          y="138"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="11"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          95.8%
        </text>
        <VerticalSolverBars y={146} activeCount={46} />

        <line x1="44" y1="173" x2="376" y2="173" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="191"
          fill="#E4E4E7"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Warehouses
        </text>
        <text
          x="376"
          y="191"
          textAnchor="end"
          fill="#E4E4E7"
          fontSize="11"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          83.3%
        </text>
        <VerticalSolverBars y={199} activeCount={40} activeColor="#FF6B3D" />

        <line x1="44" y1="226" x2="376" y2="226" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="244"
          fill="#A1A1AA"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Fleet Routes
        </text>
        <text
          x="376"
          y="244"
          textAnchor="end"
          fill="#A1A1AA"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Feasible
        </text>
        <VerticalSolverBars y={252} activeCount={34} activeColor="#FF5A26" inactiveColor="#34343B" />
      </g>

      <rect x="0" y="190" width="420" height="88" fill="url(#solver-bottom-fade)" />
    </svg>
  );
}

function BusinessGuardrailsUiSvg() {
  return (
    <svg
      viewBox="0 0 420 278"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <defs>
        <linearGradient id="guardrails-bottom-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0" />
          <stop offset="48%" stopColor="#141414" stopOpacity="0.45" />
          <stop offset="84%" stopColor="#141414" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#141414" stopOpacity="1" />
        </linearGradient>
        <filter id="guardrails-card-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect
        x="44"
        y="12"
        width="332"
        height="204"
        rx="12"
        fill="#18181A"
        stroke="rgba(255,90,38,0.16)"
        opacity="0.85"
      />

      <g filter="url(#guardrails-card-shadow)">
        <rect
          x="24"
          y="26"
          width="372"
          height="248"
          rx="14"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.1)"
        />
        <line
          x1="40"
          y1="26.5"
          x2="380"
          y2="26.5"
          stroke="rgba(255,255,255,0.18)"
          strokeLinecap="round"
        />

        <text
          x="44"
          y="53"
          fill="#F4F4F5"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Operations Guardrails
        </text>
        <text
          x="376"
          y="53"
          textAnchor="end"
          fill="#71717A"
          fontSize="10.5"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          No-Code
        </text>

        <line x1="24" y1="68" x2="396" y2="68" stroke="rgba(255,255,255,0.06)" />

        <text
          x="44"
          y="96"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Priority OTIF Floor
        </text>
        <text
          x="376"
          y="96"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="11"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          100%
        </text>
        <rect x="44" y="107" width="332" height="6" rx="3" fill="#27272A" />
        <rect x="44" y="107" width="306" height="6" rx="3" fill="#FF5A26" />
        <circle
          cx="350"
          cy="110"
          r="6"
          fill="#FFFFFF"
          stroke="#FF5A26"
          strokeWidth="2.5"
        />

        <text
          x="44"
          y="148"
          fill="#E4E4E7"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Shift Overtime Cap
        </text>
        <text
          x="376"
          y="148"
          textAnchor="end"
          fill="#E4E4E7"
          fontSize="11"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          12h / wk
        </text>
        <rect x="44" y="159" width="332" height="6" rx="3" fill="#27272A" />
        <rect x="44" y="159" width="204" height="6" rx="3" fill="#FF7B47" />
        <circle
          cx="248"
          cy="162"
          r="6"
          fill="#FFFFFF"
          stroke="#FF5A26"
          strokeWidth="2.5"
        />

        <line x1="44" y1="188" x2="376" y2="188" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="215"
          fill="#C4C4CA"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Changeover Minimization
        </text>
        <rect x="342" y="203" width="34" height="17" rx="8.5" fill="#FF5A26" />
        <circle cx="367" cy="211.5" r="6" fill="#FFFFFF" />

        <line x1="44" y1="236" x2="376" y2="236" stroke="rgba(255,255,255,0.04)" />

        <text
          x="44"
          y="260"
          fill="#71717A"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Safety Stock Reserve
        </text>
        <rect x="342" y="248" width="34" height="17" rx="8.5" fill="#3F3F46" />
        <circle cx="367" cy="256.5" r="6" fill="#D4D4D8" />
      </g>

      <rect x="0" y="178" width="420" height="100" fill="url(#guardrails-bottom-fade)" />
    </svg>
  );
}

function ClosedLoopDispatchUiSvg() {
  return (
    <svg
      viewBox="0 0 420 278"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <defs>
        <linearGradient id="loop-bottom-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0" />
          <stop offset="48%" stopColor="#141414" stopOpacity="0.45" />
          <stop offset="84%" stopColor="#141414" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#141414" stopOpacity="1" />
        </linearGradient>
        <filter id="loop-card-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect
        x="44"
        y="12"
        width="332"
        height="204"
        rx="12"
        fill="#18181A"
        stroke="rgba(255,90,38,0.16)"
        opacity="0.85"
      />

      <g filter="url(#loop-card-shadow)">
        <rect
          x="24"
          y="26"
          width="372"
          height="248"
          rx="14"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.1)"
        />
        <line
          x1="40"
          y1="26.5"
          x2="380"
          y2="26.5"
          stroke="rgba(255,255,255,0.18)"
          strokeLinecap="round"
        />

        <text
          x="44"
          y="53"
          fill="#F4F4F5"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Command Execution
        </text>
        <circle cx="343" cy="49" r="3" fill="#FF5A26" />
        <text
          x="376"
          y="53"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Live
        </text>

        <line x1="24" y1="68" x2="396" y2="68" stroke="rgba(255,255,255,0.06)" />

        <rect
          x="44"
          y="84"
          width="332"
          height="38"
          rx="9"
          fill="#131315"
          stroke="rgba(255,255,255,0.08)"
        />
        <text
          x="58"
          y="107"
          fill="#FFFFFF"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Schedule #482
        </text>
        <rect x="288" y="91" width="80" height="24" rx="6" fill="#FF5A26" />
        <path
          d="M 307.7 103 A 4.2 4.2 0 1 1 303.5 98.8"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M 301.8 96.8 L 304.2 98.8 L 301.8 100.8"
          stroke="#FFFFFF"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x="338"
          y="106.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Execute
        </text>

        <text
          x="44"
          y="148"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#FFFFFF" fontWeight="600">ERP</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#D4D4D8" fontWeight="400">Replenishment</tspan>
        </text>
        <circle cx="326" cy="144" r="2.8" fill="#FF5A26" />
        <text
          x="376"
          y="148"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Synced
        </text>

        <line x1="44" y1="164" x2="376" y2="164" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="186"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#FFFFFF" fontWeight="600">MES</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#D4D4D8" fontWeight="400">Line Sequences</tspan>
        </text>
        <circle cx="326" cy="182" r="2.8" fill="#FF5A26" />
        <text
          x="376"
          y="186"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Synced
        </text>

        <line x1="44" y1="202" x2="376" y2="202" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="224"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#FFFFFF" fontWeight="600">WMS</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#D4D4D8" fontWeight="400">Fleet Dispatches</tspan>
        </text>
        <circle cx="326" cy="220" r="2.8" fill="#FF5A26" />
        <text
          x="376"
          y="224"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Synced
        </text>

        <line x1="44" y1="240" x2="376" y2="240" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="262"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#FFFFFF" fontWeight="600">SCADA</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#D4D4D8" fontWeight="400">Floor Telemetry</tspan>
        </text>
        <circle cx="326" cy="258" r="2.8" fill="#FF5A26" />
        <text
          x="376"
          y="262"
          textAnchor="end"
          fill="#FF5A26"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Synced
        </text>
      </g>

      <rect x="0" y="182" width="420" height="96" fill="url(#loop-bottom-fade)" />
    </svg>
  );
}

function BeforeLatencyUiSvg() {
  return (
    <svg
      viewBox="0 0 420 278"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <defs>
        <linearGradient id="before-latency-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0" />
          <stop offset="48%" stopColor="#141414" stopOpacity="0.45" />
          <stop offset="84%" stopColor="#141414" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#141414" stopOpacity="1" />
        </linearGradient>
        <filter id="before-latency-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect
        x="44"
        y="12"
        width="332"
        height="204"
        rx="12"
        fill="#18181A"
        stroke="rgba(255,255,255,0.05)"
        opacity="0.7"
      />

      <g filter="url(#before-latency-shadow)">
        <rect
          x="24"
          y="26"
          width="372"
          height="248"
          rx="14"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.09)"
        />
        <line
          x1="40"
          y1="26.5"
          x2="380"
          y2="26.5"
          stroke="rgba(255,255,255,0.14)"
          strokeLinecap="round"
        />

        <text
          x="44"
          y="53"
          fill="#F4F4F5"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Weekly BI Report
        </text>
        <circle cx="332" cy="49" r="3" fill="#EF4444" />
        <text
          x="376"
          y="53"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          4d Lag
        </text>

        <line x1="24" y1="68" x2="396" y2="68" stroke="rgba(255,255,255,0.06)" />

        <rect
          x="44"
          y="82"
          width="332"
          height="36"
          rx="9"
          fill="#131315"
          stroke="rgba(255,255,255,0.07)"
        />
        <text
          x="58"
          y="104"
          fill="#D4D4D8"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Friday Reconciliation
        </text>
        <rect
          x="298"
          y="89"
          width="70"
          height="22"
          rx="6"
          fill="rgba(239,68,68,0.12)"
          stroke="rgba(239,68,68,0.32)"
        />
        <text
          x="333"
          y="103.5"
          textAnchor="middle"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Outdated
        </text>

        <text
          x="44"
          y="138"
          fill="#D4D4D8"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Plants
        </text>
        <text
          x="376"
          y="138"
          textAnchor="end"
          fill="#949499"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Manual CSV
        </text>
        <VerticalSolverBars y={146} activeCount={16} activeColor="#EF4444" inactiveColor="#3A3A42" />

        <line x1="44" y1="173" x2="376" y2="173" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="191"
          fill="#A1A1AA"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Warehouses
        </text>
        <text
          x="376"
          y="191"
          textAnchor="end"
          fill="#949499"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          4d Stale
        </text>
        <VerticalSolverBars y={199} activeCount={12} activeColor="#F87171" inactiveColor="#3A3A42" />

        <line x1="44" y1="226" x2="376" y2="226" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="244"
          fill="#71717A"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Fleet Routes
        </text>
        <text
          x="376"
          y="244"
          textAnchor="end"
          fill="#71717A"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Unchecked
        </text>
        <VerticalSolverBars y={252} activeCount={8} activeColor="#71717A" inactiveColor="#2E2E35" />
      </g>

      <rect x="0" y="190" width="420" height="88" fill="url(#before-latency-fade)" />
    </svg>
  );
}

function BeforeOwnershipUiSvg() {
  return (
    <svg
      viewBox="0 0 420 278"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <defs>
        <linearGradient id="before-guardrails-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0" />
          <stop offset="48%" stopColor="#141414" stopOpacity="0.45" />
          <stop offset="84%" stopColor="#141414" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#141414" stopOpacity="1" />
        </linearGradient>
        <filter id="before-guardrails-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect
        x="44"
        y="12"
        width="332"
        height="204"
        rx="12"
        fill="#18181A"
        stroke="rgba(255,255,255,0.05)"
        opacity="0.7"
      />

      <g filter="url(#before-guardrails-shadow)">
        <rect
          x="24"
          y="26"
          width="372"
          height="248"
          rx="14"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.09)"
        />
        <line
          x1="40"
          y1="26.5"
          x2="380"
          y2="26.5"
          stroke="rgba(255,255,255,0.14)"
          strokeLinecap="round"
        />

        <text
          x="44"
          y="53"
          fill="#F4F4F5"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Site Targets
        </text>
        <text
          x="376"
          y="53"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Siloed
        </text>

        <line x1="24" y1="68" x2="396" y2="68" stroke="rgba(255,255,255,0.06)" />

        <text
          x="44"
          y="96"
          fill="#D4D4D8"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Procurement Cost Target
        </text>
        <text
          x="376"
          y="96"
          textAnchor="end"
          fill="#949499"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Min Stock
        </text>
        <rect x="44" y="107" width="332" height="6" rx="3" fill="#27272A" />
        <rect x="44" y="107" width="68" height="6" rx="3" fill="#71717A" />
        <circle
          cx="112"
          cy="110"
          r="6"
          fill="#E4E4E7"
          stroke="#71717A"
          strokeWidth="2.5"
        />

        <text
          x="44"
          y="148"
          fill="#D4D4D8"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Plant Output KPI
        </text>
        <text
          x="376"
          y="148"
          textAnchor="end"
          fill="#F87171"
          fontSize="11"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Overloaded
        </text>
        <rect x="44" y="159" width="332" height="6" rx="3" fill="#27272A" />
        <rect x="44" y="159" width="302" height="6" rx="3" fill="#EF4444" />
        <circle
          cx="346"
          cy="162"
          r="6"
          fill="#FFFFFF"
          stroke="#EF4444"
          strokeWidth="2.5"
        />

        <line x1="44" y1="188" x2="376" y2="188" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="215"
          fill="#A1A1AA"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Cross-Site Priority Sync
        </text>
        <rect x="342" y="203" width="34" height="17" rx="8.5" fill="#27272A" />
        <circle cx="350.5" cy="211.5" r="6" fill="#71717A" />

        <line x1="44" y1="236" x2="376" y2="236" stroke="rgba(255,255,255,0.04)" />

        <text
          x="44"
          y="260"
          fill="#71717A"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          OTIF Delivery Guardrail
        </text>
        <rect x="342" y="248" width="34" height="17" rx="8.5" fill="#27272A" />
        <circle cx="350.5" cy="256.5" r="6" fill="#52525B" />
      </g>

      <rect x="0" y="178" width="420" height="100" fill="url(#before-guardrails-fade)" />
    </svg>
  );
}

function BeforeExecutionUiSvg() {
  return (
    <svg
      viewBox="0 0 420 278"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <defs>
        <linearGradient id="before-loop-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141414" stopOpacity="0" />
          <stop offset="48%" stopColor="#141414" stopOpacity="0.45" />
          <stop offset="84%" stopColor="#141414" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#141414" stopOpacity="1" />
        </linearGradient>
        <filter id="before-loop-shadow" x="-10%" y="-10%" width="120%" height="130%">
          <feDropShadow dx="0" dy="14" stdDeviation="12" floodColor="#000000" floodOpacity="0.6" />
        </filter>
      </defs>

      <rect
        x="44"
        y="12"
        width="332"
        height="204"
        rx="12"
        fill="#18181A"
        stroke="rgba(255,255,255,0.05)"
        opacity="0.7"
      />

      <g filter="url(#before-loop-shadow)">
        <rect
          x="24"
          y="26"
          width="372"
          height="248"
          rx="14"
          fill="#1A1A1D"
          stroke="rgba(255,255,255,0.09)"
        />
        <line
          x1="40"
          y1="26.5"
          x2="380"
          y2="26.5"
          stroke="rgba(255,255,255,0.14)"
          strokeLinecap="round"
        />

        <text
          x="44"
          y="53"
          fill="#F4F4F5"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Master_Plan_v14.xlsx
        </text>
        <circle cx="331" cy="49" r="3" fill="#EF4444" />
        <text
          x="376"
          y="53"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Broken
        </text>

        <line x1="24" y1="68" x2="396" y2="68" stroke="rgba(255,255,255,0.06)" />

        <rect
          x="44"
          y="84"
          width="332"
          height="38"
          rx="9"
          fill="#131315"
          stroke="rgba(255,255,255,0.07)"
        />
        <text
          x="58"
          y="107"
          fill="#D4D4D8"
          fontSize="11"
          fontWeight="500"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Urgent Order #482
        </text>
        <rect
          x="288"
          y="91"
          width="80"
          height="24"
          rx="6"
          fill="rgba(239,68,68,0.14)"
          stroke="rgba(239,68,68,0.35)"
        />
        <path
          d="M 301.5 100 L 306.5 105 M 306.5 100 L 301.5 105"
          stroke="#F87171"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <text
          x="336"
          y="106.5"
          textAnchor="middle"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          #REF!
        </text>

        <text
          x="44"
          y="148"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#E4E4E7" fontWeight="600">ERP</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#949499" fontWeight="400">CSV Exports</tspan>
        </text>
        <circle cx="340" cy="144" r="2.8" fill="#EF4444" />
        <text
          x="376"
          y="148"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Stale
        </text>

        <line x1="44" y1="164" x2="376" y2="164" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="186"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#E4E4E7" fontWeight="600">MES</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#949499" fontWeight="400">Emailed Sheet</tspan>
        </text>
        <circle cx="340" cy="182" r="2.8" fill="#EF4444" />
        <text
          x="376"
          y="186"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Stale
        </text>

        <line x1="44" y1="202" x2="376" y2="202" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="224"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#E4E4E7" fontWeight="600">WMS</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#949499" fontWeight="400">Manual Entry</tspan>
        </text>
        <circle cx="340" cy="220" r="2.8" fill="#EF4444" />
        <text
          x="376"
          y="224"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Stale
        </text>

        <line x1="44" y1="240" x2="376" y2="240" stroke="rgba(255,255,255,0.05)" />

        <text
          x="44"
          y="262"
          fontSize="11"
          fontFamily="Inter, system-ui, sans-serif"
        >
          <tspan fill="#E4E4E7" fontWeight="600">SCADA</tspan>
          <tspan fill="#52525B"> · </tspan>
          <tspan fill="#949499" fontWeight="400">Unlinked</tspan>
        </text>
        <circle cx="340" cy="258" r="2.8" fill="#EF4444" />
        <text
          x="376"
          y="262"
          textAnchor="end"
          fill="#F87171"
          fontSize="10.5"
          fontWeight="600"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Stale
        </text>
      </g>

      <rect x="0" y="182" width="420" height="96" fill="url(#before-loop-fade)" />
    </svg>
  );
}

const PROBLEM_CARDS_BY_MODE: Record<ComparisonMode, ProblemCardItem[]> = {
  with: [
    {
      index: '01',
      dimension: 'Decision Latency',
      title: 'Real-Time Multi-Site Solvers',
      description:
        'Millions of operational trade-offs computed simultaneously across plants, warehouses, and fleets in continuous real time.',
      icon: 'clock',
      renderUiSvg: () => <MultiSiteSolverUiSvg />,
    },
    {
      index: '02',
      dimension: 'Operational Ownership',
      title: 'Team-Owned Business Guardrails',
      description:
        'Operations leads adjust service floors, overtime caps, and priority rules directly—zero data science coding required.',
      icon: 'shield',
      renderUiSvg: () => <BusinessGuardrailsUiSvg />,
    },
    {
      index: '03',
      dimension: 'Execution Loop',
      title: 'Closed-Loop Command Execution',
      description:
        'Constraint-feasible production sequences, replenishment orders, and dispatches sync directly into live ERP, MES, and WMS feeds.',
      icon: 'spreadsheet',
      renderUiSvg: () => <ClosedLoopDispatchUiSvg />,
    },
  ],
  before: [
    {
      index: '01',
      dimension: 'Decision Latency',
      title: 'Delayed Post-Mortem Reporting',
      description:
        'Siloed ERP and BI dashboards surface capacity shortages and overtime spikes days after margins have already leaked across sites.',
      icon: 'clock',
      renderUiSvg: () => <BeforeLatencyUiSvg />,
    },
    {
      index: '02',
      dimension: 'Operational Ownership',
      title: 'Conflicting Site KPIs',
      description:
        'Procurement, warehouse, and plant-floor teams optimize separate targets that pull delivery commitments in opposite directions.',
      icon: 'shield',
      renderUiSvg: () => <BeforeOwnershipUiSvg />,
    },
    {
      index: '03',
      dimension: 'Execution Loop',
      title: 'Manual Spreadsheet Firefighting',
      description:
        'Static planning workbooks break the moment urgent orders, supplier delays, or unplanned downtime hit the shop floor.',
      icon: 'spreadsheet',
      renderUiSvg: () => <BeforeExecutionUiSvg />,
    },
  ],
};

export function ProblemCardsShowcase() {
  const [comparisonMode, setComparisonMode] = useState<ComparisonMode>('with');
  const isLive = comparisonMode === 'with';
  const cards = PROBLEM_CARDS_BY_MODE[comparisonMode];

  return (
    <section
      id="problem-showcase"
      className="scroll-mt-16 border-b border-white/[0.06] py-12 sm:py-16 lg:py-24"
    >
      <div className="mx-auto w-full px-4 sm:px-8 lg:px-[max(2.5rem,2.8vw)]">
        <ScrollReveal className="mb-8 sm:mb-12 flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.04em] text-[#FF5A26] mb-2.5 sm:mb-3">
              01 · The Problem
            </p>
            <h2 className="text-[clamp(1.16rem,2.8vw,2.5rem)] font-semibold leading-[1.16] sm:leading-[1.12] tracking-[-0.025em] text-white mb-3">
              End Spreadsheet Guesswork Without Hiring a Data Science Lab
            </h2>
            <p className="text-[12.5px] sm:text-base leading-[1.55] sm:leading-[1.65] text-[#949499]">
              Traditional optimization requires months of custom modeling—leaving 95% of
              daily operational decisions on spreadsheets.{' '}
              <strong className="font-medium text-white">DIOS</strong> puts real-time
              mathematical control directly in your operations team’s hands.
            </p>
          </div>

          <div
            role="group"
            aria-label="Operational mode comparison"
            className="inline-grid w-full sm:w-auto grid-cols-2 gap-1 rounded-xl border border-white/[0.08] bg-[#141414] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] shrink-0"
          >
            <button
              type="button"
              aria-pressed={isLive}
              onClick={() => setComparisonMode('with')}
              className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5A26] ${
                isLive
                  ? 'bg-gradient-to-b from-[#FF6836] to-[#EE4914] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
                  : 'text-[#949499] hover:text-white'
              }`}
            >
              <FlexIcon name="check-circle" className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>With DIOS Live</span>
            </button>
            <button
              type="button"
              aria-pressed={!isLive}
              onClick={() => setComparisonMode('before')}
              className={`inline-flex min-h-[44px] sm:min-h-[40px] items-center justify-center gap-1.5 sm:gap-2 rounded-lg px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                !isLive
                  ? 'bg-[#222225] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                  : 'text-[#949499] hover:text-white'
              }`}
            >
              <FlexIcon name="x-circle" className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span>Before DIOS</span>
            </button>
          </div>
        </ScrollReveal>

        {/* Calm 3-Column Bento Row with Taller Cards, Layered UI SVGs & Bottom Depth Fade */}
        <ScrollStagger
          key={comparisonMode}
          className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3"
        >
          {cards.map((card) => (
            <ScrollStaggerItem key={card.index} className="flex">
              <article
                className={`group relative flex w-full min-h-0 sm:min-h-[440px] lg:min-h-[490px] flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#141414] shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_24px_48px_-20px_rgba(0,0,0,0.75)] transition-colors ${
                  isLive ? 'hover:border-[#FF5A26]/35' : 'hover:border-white/[0.16]'
                }`}
              >
              <div className="px-5 pt-6 pb-4 sm:px-8 sm:pt-9 sm:pb-6">
                <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
                  <span
                    className={`text-xs font-medium tracking-[0.04em] tabular-nums ${
                      isLive ? 'text-[#FF5A26]' : 'text-[#949499]'
                    }`}
                  >
                    {card.index} · {card.dimension}
                  </span>
                  <FlexIcon
                    name={card.icon}
                    className={`h-4 w-4 shrink-0 text-[#71717A] transition-colors ${
                      isLive ? 'group-hover:text-[#FF5A26]' : 'group-hover:text-[#D4D4D8]'
                    }`}
                  />
                </div>

                <h3 className="text-[16.5px] sm:text-xl font-semibold tracking-[-0.02em] text-white mb-2 sm:mb-2.5">
                  {card.title}
                </h3>
                <p className="text-[12.5px] sm:text-sm leading-[1.55] sm:leading-relaxed text-[#949499]">
                  {card.description}
                </p>
              </div>

              <div className="relative mt-auto pt-2 sm:pt-4 px-2 sm:px-3">
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 -top-10 bottom-6 ${
                    isLive
                      ? 'bg-[radial-gradient(ellipse_62%_50%_at_50%_46%,rgba(255,90,38,0.22)_0%,rgba(255,90,38,0.08)_38%,transparent_70%)]'
                      : 'bg-[radial-gradient(ellipse_62%_50%_at_50%_46%,rgba(255,90,38,0.12)_0%,rgba(255,90,38,0.04)_38%,transparent_70%)]'
                  }`}
                />
                <div className="relative z-10 overflow-hidden">
                  {card.renderUiSvg()}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-14 sm:h-20 bg-gradient-to-t from-[#141414] via-[#141414]/82 to-transparent"
                  />
                </div>
              </div>
            </article>
            </ScrollStaggerItem>
          ))}
        </ScrollStagger>
      </div>
    </section>
  );
}
