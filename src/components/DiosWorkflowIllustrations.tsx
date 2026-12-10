import type { ReactNode } from 'react';

function IsoGridBackdrop({ uid }: { uid: string }) {
  return (
    <>
      <defs>
        <pattern
          id={`iso-grid-${uid}`}
          width="28"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 14 0 L 28 7 L 14 14 L 0 7 Z"
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth="0.75"
          />
        </pattern>
        <radialGradient id={`iso-fade-${uid}`} cx="50%" cy="62%" r="52%">
          <stop offset="0%" stopColor="white" stopOpacity="1" />
          <stop offset="68%" stopColor="white" stopOpacity="0.4" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </radialGradient>
        <mask id={`iso-mask-${uid}`}>
          <rect width="280" height="184" fill={`url(#iso-fade-${uid})`} />
        </mask>
      </defs>
      <rect
        x="16"
        y="70"
        width="248"
        height="112"
        fill={`url(#iso-grid-${uid})`}
        mask={`url(#iso-mask-${uid})`}
      />
    </>
  );
}

function IsoBasePedestal({ cx = 140, cy = 128 }: { cx?: number; cy?: number }) {
  const hw = 58;
  const hh = 29;
  const depth = 7;

  return (
    <g>
      {/* Dotted isometric footprint beneath pedestal */}
      <polygon
        points={`${cx},${cy - hh + 10} ${cx + hw},${cy + 10} ${cx},${cy + hh + 10} ${cx - hw},${cy + 10}`}
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      {/* Pedestal extruded lower side wall */}
      <path
        d={`M ${cx - hw} ${cy} L ${cx} ${cy + hh} L ${cx + hw} ${cy} L ${cx + hw} ${cy + depth} L ${cx} ${cy + hh + depth} L ${cx - hw} ${cy + depth} Z`}
        fill="#111113"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      {/* Pedestal top surface */}
      <polygon
        points={`${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`}
        fill="#1B1B1E"
        stroke="rgba(255,255,255,0.34)"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </g>
  );
}

function IsoBox({
  cx,
  cy,
  hw,
  hh,
  h,
  topFill = '#222226',
  leftFill = '#161619',
  rightFill = '#121214',
  stroke = 'rgba(255,255,255,0.38)',
}: {
  cx: number;
  cy: number;
  hw: number;
  hh: number;
  h: number;
  topFill?: string;
  leftFill?: string;
  rightFill?: string;
  stroke?: string;
}) {
  return (
    <g>
      <polygon
        points={`${cx - hw},${cy} ${cx},${cy + hh} ${cx},${cy + hh + h} ${cx - hw},${cy + h}`}
        fill={leftFill}
        stroke={stroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points={`${cx},${cy + hh} ${cx + hw},${cy} ${cx + hw},${cy + h} ${cx},${cy + hh + h}`}
        fill={rightFill}
        stroke={stroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points={`${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`}
        fill={topFill}
        stroke={stroke}
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </g>
  );
}

/* Step 01: Encode Your Enterprise — 4 Stack Sources Converging into Central Twin Core */
function EncodeEnterpriseIllustration() {
  const sourceNodes = [
    { x: 64, y: 74, lineEnd: [108, 106], active: true },
    { x: 216, y: 74, lineEnd: [172, 106], active: false },
    { x: 56, y: 112, lineEnd: [104, 132], active: false },
    { x: 224, y: 112, lineEnd: [176, 132], active: true },
  ];

  return (
    <svg
      viewBox="0 0 280 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <IsoGridBackdrop uid="step01" />
      <IsoBasePedestal cx={140} cy={130} />

      {/* Center receptor ring on pedestal */}
      <ellipse
        cx="140"
        cy="130"
        rx="26"
        ry="13"
        fill="none"
        stroke="rgba(255,90,38,0.5)"
        strokeWidth="1"
      />
      <ellipse
        cx="140"
        cy="130"
        rx="14"
        ry="7"
        fill="rgba(255,90,38,0.16)"
        stroke="#FF5A26"
        strokeWidth="1"
      />

      {/* Dotted isometric ingestion lines from ERP / MES / WMS / SCADA wafers */}
      {sourceNodes.map((node, i) => (
        <g key={i}>
          <path
            d={`M ${node.x} ${node.y + 12} L ${node.x} ${node.lineEnd[1]} L ${node.lineEnd[0]} ${node.lineEnd[1]}`}
            stroke={node.active ? 'rgba(255,90,38,0.75)' : 'rgba(255,255,255,0.28)'}
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          <circle
            cx={node.lineEnd[0]}
            cy={node.lineEnd[1]}
            r="2"
            fill={node.active ? '#FF5A26' : 'rgba(255,255,255,0.45)'}
          />
        </g>
      ))}

      {/* Central Digital Twin Core: stacked structural slabs + illuminated orange core */}
      <IsoBox
        cx={140}
        cy={102}
        hw={26}
        hh={13}
        h={8}
        topFill="#1D1D20"
        leftFill="#141416"
        rightFill="#101012"
        stroke="rgba(255,255,255,0.36)"
      />
      <IsoBox
        cx={140}
        cy={86}
        hw={20}
        hh={10}
        h={9}
        topFill="#FF5A26"
        leftFill="#D94516"
        rightFill="#9E2E0A"
        stroke="#FF855E"
      />
      <IsoBox
        cx={140}
        cy={72}
        hw={26}
        hh={13}
        h={6}
        topFill="#222226"
        leftFill="#17171A"
        rightFill="#121214"
        stroke="rgba(255,255,255,0.48)"
      />
      {/* Top twin lattice crosshairs */}
      <line x1="126" y1="72" x2="154" y2="72" stroke="rgba(255,255,255,0.25)" strokeWidth="0.9" />
      <line x1="140" y1="65" x2="140" y2="79" stroke="rgba(255,255,255,0.25)" strokeWidth="0.9" />

      {/* 4 Floating Stack Source Wafers (ERP, MES, WMS, SCADA) */}
      {sourceNodes.map((node, i) => (
        <g key={`wafer-${i}`}>
          <IsoBox
            cx={node.x}
            cy={node.y}
            hw={18}
            hh={9}
            h={4}
            topFill={node.active ? '#231D1B' : '#1C1C20'}
            leftFill="#141416"
            rightFill="#101012"
            stroke={node.active ? 'rgba(255,90,38,0.65)' : 'rgba(255,255,255,0.32)'}
          />
          <circle
            cx={node.x}
            cy={node.y}
            r="2"
            fill={node.active ? '#FF5A26' : 'rgba(255,255,255,0.55)'}
          />
        </g>
      ))}
    </svg>
  );
}

/* Step 02: Define Your Decisions — Precision Isometric Constraint Guardrail Console */
function DefineDecisionsIllustration() {
  return (
    <svg
      viewBox="0 0 280 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <IsoGridBackdrop uid="step02" />
      <IsoBasePedestal cx={140} cy={130} />

      {/* Inner beveled control plate */}
      <polygon
        points="140,106 186,129 140,152 94,129"
        fill="#141416"
        stroke="rgba(255,255,255,0.24)"
        strokeWidth="1"
      />

      {/* 3 Parallel Isometric Slider Tracks on the control plate */}
      <line
        x1="108"
        y1="126"
        x2="144"
        y2="108"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="123"
        y1="133.5"
        x2="159"
        y2="115.5"
        stroke="rgba(255,90,38,0.55)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="138"
        y1="141"
        x2="174"
        y2="123"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Slider Fader 1 (Back track — wireframe cap) */}
      <IsoBox
        cx={122}
        cy={115}
        hw={9}
        hh={4.5}
        h={5}
        topFill="#26262B"
        leftFill="#17171A"
        rightFill="#121215"
        stroke="rgba(255,255,255,0.45)"
      />

      {/* Slider Fader 2 (Center track — Solid Burnt-Orange active guardrail key) */}
      <IsoBox
        cx={148}
        cy={116}
        hw={11}
        hh={5.5}
        h={6}
        topFill="#FF5A26"
        leftFill="#D94516"
        rightFill="#9E2E0A"
        stroke="#FF8D66"
      />

      {/* Slider Fader 3 (Front track — wireframe cap) */}
      <IsoBox
        cx={153}
        cy={130}
        hw={9}
        hh={4.5}
        h={5}
        topFill="#26262B"
        leftFill="#17171A"
        rightFill="#121215"
        stroke="rgba(255,255,255,0.45)"
      />

      {/* Dotted projection lines lifting rules from console to floating constraint cards */}
      <line
        x1="122"
        y1="110"
        x2="104"
        y2="78"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <line
        x1="148"
        y1="110"
        x2="162"
        y2="68"
        stroke="rgba(255,90,38,0.75)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Left Floating Constraint Rule Card */}
      <g>
        <polygon
          points="74,58 118,36 118,62 74,84"
          fill="#1B1B1E"
          stroke="rgba(255,255,255,0.36)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <line x1="82" y1="64" x2="110" y2="50" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
        <line x1="82" y1="71" x2="104" y2="60" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
      </g>

      {/* Right Floating Active Objective Card */}
      <g>
        <polygon
          points="138,44 196,15 196,52 138,81"
          fill="#1F1A18"
          stroke="rgba(255,90,38,0.65)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        {/* Crisp orange rule bar inside card */}
        <line x1="148" y1="51" x2="184" y2="33" stroke="#FF5A26" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="148" y1="60" x2="178" y2="45" stroke="rgba(255,255,255,0.45)" strokeWidth="1.2" />
        <line x1="148" y1="67" x2="172" y2="55" stroke="rgba(255,255,255,0.24)" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

/* Step 03: Compute The Optimal Decision — Permutation Lattice Converging on Single Optimal Peak */
function ComputeOptimalIllustration() {
  // 3x3 isometric grid of candidate permutations on pedestal
  const gridPoints: { row: number; col: number; cx: number; cy: number; h: number; isOptimum: boolean }[] = [];
  const originX = 140;
  const originY = 104;

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cx = originX + (col - row) * 19;
      const cy = originY + (col + row) * 9.5;
      const isOptimum = row === 1 && col === 1;
      const heights = [
        [8, 12, 6],
        [10, 48, 9],
        [7, 14, 11],
      ];
      gridPoints.push({
        row,
        col,
        cx,
        cy,
        h: heights[row][col],
        isOptimum,
      });
    }
  }

  // Sort back-to-front so nearer isometric columns overlap cleanly
  gridPoints.sort((a, b) => a.row + a.col - (b.row + b.col));

  return (
    <svg
      viewBox="0 0 280 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <IsoGridBackdrop uid="step03" />
      <IsoBasePedestal cx={140} cy={130} />

      {/* Subtle solver evaluation ring on pedestal */}
      <ellipse
        cx="140"
        cy="124"
        rx="44"
        ry="22"
        fill="none"
        stroke="rgba(255,90,38,0.22)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Render candidate permutation columns back-to-front */}
      {gridPoints.map((node) => {
        if (node.isOptimum) {
          return (
            <g key="optimum">
              {/* Illuminated Provably Optimal Tower */}
              <IsoBox
                cx={node.cx}
                cy={node.cy - node.h + 14}
                hw={10}
                hh={5}
                h={node.h}
                topFill="#FF5A26"
                leftFill="#3A1C13"
                rightFill="#24110B"
                stroke="#FF7B4D"
              />
              {/* Floating Target Lock Diamond Reticle above Optimal Peak */}
              <polygon
                points={`${node.cx},${node.cy - node.h - 2} ${node.cx + 12},${node.cy - node.h + 4} ${node.cx},${node.cy - node.h + 10} ${node.cx - 12},${node.cy - node.h + 4}`}
                fill="none"
                stroke="#FF5A26"
                strokeWidth="1.2"
              />
              <circle
                cx={node.cx}
                cy={node.cy - node.h + 4}
                r="2.2"
                fill="#FF5A26"
              />
            </g>
          );
        }

        return (
          <IsoBox
            key={`${node.row}-${node.col}`}
            cx={node.cx}
            cy={node.cy - node.h + 14}
            hw={8}
            hh={4}
            h={node.h}
            topFill="#222226"
            leftFill="#161619"
            rightFill="#111113"
            stroke="rgba(255,255,255,0.28)"
          />
        );
      })}
    </svg>
  );
}

/* Step 04: Execute & Monitor — Closed-Loop Bidirectional Execution & Live Re-Optimization */
function ExecuteMonitorIllustration() {
  return (
    <svg
      viewBox="0 0 280 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="block w-full h-auto select-none"
    >
      <IsoGridBackdrop uid="step04" />
      <IsoBasePedestal cx={140} cy={130} />

      {/* Embedded closed-loop orbital circuit track on pedestal */}
      <ellipse
        cx="140"
        cy="128"
        rx="40"
        ry="20"
        fill="none"
        stroke="rgba(255,255,255,0.26)"
        strokeWidth="1.2"
      />
      {/* Forward command arc (orange) */}
      <path
        d="M 103 123 A 40 20 0 0 1 177 123"
        fill="none"
        stroke="#FF5A26"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Return feedback telemetry arc (dashed white) */}
      <path
        d="M 177 133 A 40 20 0 0 1 103 133"
        fill="none"
        stroke="rgba(255,255,255,0.55)"
        strokeWidth="1.2"
        strokeDasharray="2.5 3"
      />

      {/* Left Terminal: DIOS Command Actuator (pushing schedules out) */}
      <IsoBox
        cx={102}
        cy={108}
        hw={14}
        hh={7}
        h={18}
        topFill="#FF5A26"
        leftFill="#3A1D14"
        rightFill="#23120D"
        stroke="#FF7E52"
      />

      {/* Right Terminal: Plant / Field Floor Node (returning live status) */}
      <IsoBox
        cx={178}
        cy={112}
        hw={14}
        hh={7}
        h={14}
        topFill="#242428"
        leftFill="#17171A"
        rightFill="#121214"
        stroke="rgba(255,255,255,0.42)"
      />

      {/* Overhead Closed-Loop Execution Bridge & Re-Optimization Trigger Arc */}
      <path
        d="M 102 96 C 102 58, 178 58, 178 100"
        fill="none"
        stroke="#FF5A26"
        strokeWidth="1.4"
      />
      {/* Arrowhead entering right system node */}
      <path
        d="M 174 96 L 178 101 L 182 95"
        fill="none"
        stroke="#FF5A26"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Dotted telemetry return bridge underneath */}
      <path
        d="M 178 134 C 178 152, 102 152, 102 132"
        fill="none"
        stroke="rgba(255,255,255,0.38)"
        strokeWidth="1.1"
        strokeDasharray="2 3"
      />
      {/* Arrowhead returning to command actuator */}
      <path
        d="M 98 136 L 102 131 L 106 137"
        fill="none"
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Floating Re-Optimize Sync Node at apex */}
      <g>
        <IsoBox
          cx={140}
          cy={64}
          hw={12}
          hh={6}
          h={5}
          topFill="#1E1E22"
          leftFill="#151518"
          rightFill="#101013"
          stroke="rgba(255,255,255,0.5)"
        />
        <circle cx="140" cy="64" r="2.6" fill="#FF5A26" />
      </g>
    </svg>
  );
}

const STEP_ILLUSTRATIONS: Record<string, () => ReactNode> = {
  '01': () => <EncodeEnterpriseIllustration />,
  '02': () => <DefineDecisionsIllustration />,
  '03': () => <ComputeOptimalIllustration />,
  '04': () => <ExecuteMonitorIllustration />,
};

export function DiosWorkflowIllustration({ step }: { step: string }) {
  const render = STEP_ILLUSTRATIONS[step];
  if (!render) return null;
  return <>{render()}</>;
}
