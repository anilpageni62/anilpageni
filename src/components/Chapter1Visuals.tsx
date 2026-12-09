import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { VisualSketchKey } from '../types/courseTypes';
import {
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  AlertTriangle,
  Building2,
  Landmark,
  Droplets,
  Zap,
  Compass,
  Route,
} from 'lucide-react';

interface Chapter1VisualsProps {
  sketchKey: VisualSketchKey;
  dark?: boolean;
  compact?: boolean;
}

export const Chapter1Visuals: React.FC<Chapter1VisualsProps> = ({
  sketchKey,
  dark = false,
  compact = false,
}) => {
  switch (sketchKey) {
    case 'infrastructure-smartart':
      return <HardSoftSmartArt dark={dark} />;
    case 'surveying-vs-settingout':
      return <SurveyingVsSettingOutSketch dark={dark} compact={compact} />;
    case 'whole-to-part':
      return <WholeToPartSketch dark={dark} />;
    case 'building-diagonal-check':
      return <BuildingDiagonalSketch dark={dark} />;
    case 'cut-fill-profile':
      return <CutFillProfileSketch dark={dark} />;
    case 'power-grid-flow':
      return <PowerGridSmartArt dark={dark} />;
    case 'combined-sewer-flow':
      return <CombinedSewerSketch dark={dark} />;
    default:
      return <SurveyingVsSettingOutSketch dark={dark} compact={compact} />;
  }
};

/* ============================================================================
   1. Hard vs Soft Infrastructure Interactive SmartArt
   ============================================================================ */
const HardSoftSmartArt: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [selectedBranch, setSelectedBranch] = useState<'hard' | 'soft'>('hard');
  const [activeItem, setActiveItem] = useState<number>(0);

  const hardItems = [
    {
      title: 'Transportation Networks',
      detail: 'Highways, bridges, tunnels, railways, ports & airways.',
      surveyRole: 'Centerline alignment, vertical curves, superelevation & grade staking.',
    },
    {
      title: 'Water & Sewerage Systems',
      detail: 'Bulk water pipelines, reservoirs, treatment plants & gravity sewers.',
      surveyRole: 'Invert gradient control, thrust-block coordinates & manhole staking.',
    },
    {
      title: 'Energy Generation & Grids',
      detail: 'Hydropower dams, spillways, substations & transmission towers.',
      surveyRole: 'Dam deformation monitoring, tower leg squaring & profile clearance.',
    },
    {
      title: 'Urban & Civic Structures',
      detail: 'Commercial complexes, institutional campuses & housing subdivisions.',
      surveyRole: 'Batter boards, orthogonal column grids, diagonal checks & plumb control.',
    },
  ];

  const softItems = [
    {
      title: 'Financial & Economic Systems',
      detail: 'Banks, capital markets, development funds & regulatory institutions.',
      surveyRole: 'Relies on verified quantity measurements for project disbursement.',
    },
    {
      title: 'Health & Education Services',
      detail: 'Hospitals, universities, laboratories & public research bodies.',
      surveyRole: 'Housed inside hard building infrastructure built to strict tolerances.',
    },
    {
      title: 'Governance & Law Enforcement',
      detail: 'Municipal authorities, courts, emergency services & building codes.',
      surveyRole: 'Enforces survey norms, land boundaries, and as-built compliance.',
    },
    {
      title: 'IT & Operational Policies',
      detail: 'Digital asset registries, maintenance schedules & utility management.',
      surveyRole: 'Consumes GIS & as-built survey coordinates for lifelong asset upkeep.',
    },
  ];

  const list = selectedBranch === 'hard' ? hardItems : softItems;
  const current = list[activeItem] || list[0];

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-6 space-y-5 ${
        dark
          ? 'bg-slate-900/90 border-slate-800 text-slate-100'
          : 'bg-slate-50/90 border-slate-200 text-slate-900'
      }`}
    >
      {/* Top Root Node */}
      <div className="flex flex-col items-center">
        <div
          className={`px-5 py-2.5 rounded-xl border text-center font-bold text-sm sm:text-base ${
            dark
              ? 'bg-indigo-950/70 border-indigo-700 text-indigo-200'
              : 'bg-indigo-600 border-indigo-700 text-white'
          }`}
        >
          National &amp; Civic Infrastructure Ecosystem
        </div>
        <div className="w-px h-4 bg-slate-300 dark:bg-slate-700" />
        <div className="grid grid-cols-2 gap-3 w-full max-w-2xl">
          <button
            type="button"
            onClick={() => {
              setSelectedBranch('hard');
              setActiveItem(0);
            }}
            className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedBranch === 'hard'
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                : dark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            <Building2 className="w-4 h-4 shrink-0" />
            <span>Hard Infrastructure (Physical)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedBranch('soft');
              setActiveItem(0);
            }}
            className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
              selectedBranch === 'soft'
                ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                : dark
                  ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            <Landmark className="w-4 h-4 shrink-0" />
            <span>Soft Infrastructure (Institutional)</span>
          </button>
        </div>
      </div>

      {/* Interactive Branch Nodes */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-5 space-y-2">
          {list.map((item, idx) => {
            const isSelected = activeItem === idx;
            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveItem(idx)}
                className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? selectedBranch === 'hard'
                      ? dark
                        ? 'bg-emerald-950/60 border-emerald-500 text-emerald-100'
                        : 'bg-emerald-50 border-emerald-500 text-emerald-950'
                      : dark
                        ? 'bg-amber-950/50 border-amber-500 text-amber-100'
                        : 'bg-amber-50 border-amber-500 text-amber-950'
                    : dark
                      ? 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                }`}
              >
                <div className="font-bold text-xs sm:text-sm">{item.title}</div>
                <div className="text-xs opacity-80 mt-0.5 line-clamp-1">{item.detail}</div>
              </button>
            );
          })}
        </div>

        <div
          className={`md:col-span-7 rounded-xl border p-4 sm:p-5 flex flex-col justify-between space-y-4 ${
            dark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
          }`}
        >
          <div className="space-y-2">
            <div className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-400">
              {selectedBranch === 'hard'
                ? 'Civil Engineering Primary Focus'
                : 'Institutional Support Layer'}
            </div>
            <h4 className="text-base sm:text-lg font-bold">{current.title}</h4>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {current.detail}
            </p>
          </div>
          <div
            className={`p-3.5 rounded-lg border text-xs sm:text-sm ${
              dark
                ? 'bg-slate-900 border-slate-800 text-slate-200'
                : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <div className="font-bold text-emerald-700 dark:text-emerald-400 mb-1">
              Construction Survey Connection
            </div>
            <p>{current.surveyRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   2. Normal Surveying vs Setting Out (Animated Reverse Process Sketch)
   ============================================================================ */
const SurveyingVsSettingOutSketch: React.FC<{ dark: boolean; compact?: boolean }> = ({
  dark,
  compact = false,
}) => {
  const [mode, setMode] = useState<'survey' | 'setout'>('setout');
  const [isPlaying, setIsPlaying] = useState(true);
  const [pulsePhase, setPulsePhase] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setPulsePhase((p) => (p + 1) % 100);
    }, 50);
    return () => clearInterval(id);
  }, [isPlaying]);

  const progress = pulsePhase / 100;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        dark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setMode('survey')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'survey'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            1. Normal Surveying (Ground → Plan)
          </button>
          <button
            type="button"
            onClick={() => setMode('setout')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              mode === 'setout'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            2. Setting Out / Construction (Plan → Ground)
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isPlaying ? 'Pause' : 'Animate'}</span>
        </button>
      </div>

      {/* Animated SVG Canvas */}
      <div className={`w-full ${compact ? 'max-h-[260px]' : ''} overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950`}>
        <svg viewBox="0 0 820 280" className="w-full h-auto block">
          {/* Background Engineering Grid */}
          <defs>
            <pattern id="surveyGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke={dark ? '#1e293b' : '#e2e8f0'}
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="820" height="280" fill="url(#surveyGrid)" />

          {/* LEFT ZONE: Physical Ground Terrain */}
          <g>
            <rect
              x="24"
              y="22"
              width="250"
              height="236"
              rx="12"
              fill={dark ? '#0f172a' : '#ffffff'}
              stroke={mode === 'survey' ? '#4f46e5' : '#10b981'}
              strokeWidth="1.5"
            />
            <text
              x="42"
              y="48"
              fontSize="13"
              fontWeight="700"
              fill={dark ? '#f8fafc' : '#0f172a'}
            >
              Physical Construction Site
            </text>
            {/* Terrain Curve */}
            <path
              d="M 40 190 Q 95 155, 145 178 T 256 168 L 256 238 L 40 238 Z"
              fill={dark ? '#1e293b' : '#dcfce7'}
              stroke="#16a34a"
              strokeWidth="2"
            />
            {/* Control Station Tripod */}
            <line x1="86" y1="138" x2="72" y2="178" stroke="#64748b" strokeWidth="2.5" />
            <line x1="86" y1="138" x2="100" y2="178" stroke="#64748b" strokeWidth="2.5" />
            <rect x="76" y="122" width="20" height="16" rx="3" fill="#4f46e5" />
            <circle cx="86" cy="130" r="3" fill="#38bdf8" />
            <text x="60" y="198" fontSize="11" fontFamily="monospace" fill={dark ? '#cbd5e1' : '#334155'}>
              BM / Control
            </text>

            {/* Target Stake / Prism */}
            <line x1="210" y1="135" x2="210" y2="175" stroke="#dc2626" strokeWidth="2.5" />
            <polygon points="203,135 217,135 210,122" fill={mode === 'setout' ? '#10b981' : '#f59e0b'} />
            <text x="178" y="202" fontSize="11" fontFamily="monospace" fill={dark ? '#cbd5e1' : '#334155'}>
              {mode === 'setout' ? 'Staked Peg' : 'Ground Pt'}
            </text>

            {/* Measurement Ray between Tripod and Target */}
            <line
              x1="96"
              y1="130"
              x2="206"
              y2="130"
              stroke={mode === 'survey' ? '#6366f1' : '#10b981'}
              strokeWidth="2"
              strokeDasharray="5 4"
            />
            <circle
              cx={mode === 'survey' ? 206 - progress * 110 : 96 + progress * 110}
              cy="130"
              r="4.5"
              fill={mode === 'survey' ? '#f59e0b' : '#10b981'}
            />
          </g>

          {/* CENTER WORKFLOW ARROW */}
          <g>
            <rect
              x="315"
              y="88"
              width="190"
              height="96"
              rx="12"
              fill={dark ? '#1e293b' : '#eef2ff'}
              stroke={mode === 'survey' ? '#6366f1' : '#059669'}
              strokeWidth="1.5"
            />
            <text
              x="410"
              y="114"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill={mode === 'survey' ? '#4f46e5' : '#059669'}
            >
              {mode === 'survey' ? 'CAPTURE → COMPUTE → MAP' : 'READ PLAN → COMPUTE → STAKE'}
            </text>
            <text
              x="410"
              y="136"
              textAnchor="middle"
              fontSize="11"
              fontFamily="monospace"
              fill={dark ? '#cbd5e1' : '#334155'}
            >
              {mode === 'survey' ? 'Angle, Dist, RL → (E, N, Z)' : '(E, N, Z) → α, DH, Cut/Fill'}
            </text>
            {/* Animated Flow Arrow */}
            <path
              d={mode === 'survey' ? 'M 335 160 L 485 160' : 'M 485 160 L 335 160'}
              stroke={mode === 'survey' ? '#4f46e5' : '#059669'}
              strokeWidth="2.5"
            />
            <polygon
              points={mode === 'survey' ? '485,154 498,160 485,166' : '335,154 322,160 335,166'}
              fill={mode === 'survey' ? '#4f46e5' : '#059669'}
            />
            <circle
              cx={mode === 'survey' ? 335 + progress * 150 : 485 - progress * 150}
              cy="160"
              r="5"
              fill="#f59e0b"
            />
          </g>

          {/* RIGHT ZONE: Design Drawing / Topographic Plan */}
          <g>
            <rect
              x="546"
              y="22"
              width="250"
              height="236"
              rx="12"
              fill={dark ? '#0f172a' : '#ffffff'}
              stroke={mode === 'setout' ? '#10b981' : '#4f46e5'}
              strokeWidth="1.5"
            />
            <text
              x="564"
              y="48"
              fontSize="13"
              fontWeight="700"
              fill={dark ? '#f8fafc' : '#0f172a'}
            >
              {mode === 'survey' ? 'Generated Topo Map' : 'Engineering Design Plan'}
            </text>
            {/* Contour / Building Plan Lines */}
            <path
              d="M 566 105 Q 640 70, 765 110"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <path
              d="M 566 135 Q 645 100, 765 140"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="4 3"
            />
            <rect
              x="605"
              y="130"
              width="120"
              height="74"
              fill={mode === 'setout' ? 'rgba(16,185,129,0.14)' : 'rgba(99,102,241,0.12)'}
              stroke={mode === 'setout' ? '#10b981' : '#4f46e5'}
              strokeWidth="2"
            />
            <line
              x1="605"
              y1="130"
              x2="725"
              y2="204"
              stroke={mode === 'setout' ? '#10b981' : '#4f46e5'}
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <text x="665" y="172" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={dark ? '#e2e8f0' : '#0f172a'}>
              RL 1342.50 m
            </text>
            <text x="572" y="232" fontSize="11" fill={dark ? '#94a3b8' : '#475569'}>
              {mode === 'survey'
                ? 'Output: Contours & existing coordinates'
                : 'Input: Design grid, offsets & formation RL'}
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
};

/* ============================================================================
   3. Whole-to-Part Control Breakdown Animated Sketch
   ============================================================================ */
const WholeToPartSketch: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [approach, setApproach] = useState<'whole' | 'part'>('whole');
  const [stage, setStage] = useState<number>(3);

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        dark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => {
              setApproach('whole');
              setStage(3);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              approach === 'whole'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Whole → Part (Correct)
          </button>
          <button
            type="button"
            onClick={() => setApproach('part')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              approach === 'part'
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Part → Whole (Cumulative Drift)
          </button>
        </div>

        {approach === 'whole' && (
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStage(s)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border cursor-pointer ${
                  stage === s
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Step {s}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
          <svg viewBox="0 0 500 260" className="w-full h-auto block">
            {approach === 'whole' ? (
              <g>
                {/* Stage 1: Primary Control Triangle */}
                <motion.polygon
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  points="80,220 250,34 420,220"
                  fill="rgba(79,70,229,0.06)"
                  stroke="#4f46e5"
                  strokeWidth="2.5"
                />
                {['A (80,220)', 'B (250,34)', 'C (420,220)'].map((lbl, i) => {
                  const pts = [
                    [80, 220],
                    [250, 34],
                    [420, 220],
                  ][i];
                  return (
                    <g key={lbl}>
                      <circle cx={pts[0]} cy={pts[1]} r="7" fill="#4f46e5" />
                      <text
                        x={pts[0]}
                        y={i === 1 ? pts[1] - 12 : pts[1] + 18}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight="700"
                        fill={dark ? '#e2e8f0' : '#1e293b'}
                      >
                        Primary {lbl[0]}
                      </text>
                    </g>
                  );
                })}

                {/* Stage 2: Secondary Traverse inside */}
                {stage >= 2 && (
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <polygon
                      points="170,175 250,95 330,175 250,210"
                      fill="rgba(14,165,233,0.08)"
                      stroke="#0284c7"
                      strokeWidth="2"
                      strokeDasharray="5 3"
                    />
                    <line x1="80" y1="220" x2="170" y2="175" stroke="#0284c7" strokeWidth="1.2" />
                    <line x1="250" y1="34" x2="250" y2="95" stroke="#0284c7" strokeWidth="1.2" />
                    <line x1="420" y1="220" x2="330" y2="175" stroke="#0284c7" strokeWidth="1.2" />
                  </motion.g>
                )}

                {/* Stage 3: Building Stakeout inside */}
                {stage >= 3 && (
                  <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <rect
                      x="212"
                      y="135"
                      width="76"
                      height="44"
                      fill="rgba(16,185,129,0.22)"
                      stroke="#059669"
                      strokeWidth="2"
                    />
                    <text
                      x="250"
                      y="161"
                      textAnchor="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill={dark ? '#6ee7b7' : '#065f46'}
                    >
                      Building Grid
                    </text>
                  </motion.g>
                )}
              </g>
            ) : (
              <g>
                {/* Part-to-whole cumulative drift */}
                <rect
                  x="60"
                  y="145"
                  width="54"
                  height="38"
                  fill="rgba(225,29,72,0.12)"
                  stroke="#e11d48"
                  strokeWidth="2"
                />
                <path
                  d="M 114 164 L 185 152 L 265 130 L 348 96 L 436 48"
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <path
                  d="M 114 164 L 185 164 L 265 164 L 348 164 L 436 164"
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                <text x="436" y="40" textAnchor="end" fontSize="11" fontWeight="700" fill="#e11d48">
                  Drifted Position (Σ εᵢ)
                </text>
                <text x="436" y="182" textAnchor="end" fontSize="11" fill="#64748b">
                  True Design Axis
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs sm:text-sm">
          {approach === 'whole' ? (
            <>
              <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                <div className="font-bold text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Errors Stay Localized</span>
                </div>
                <p className="mt-1 text-slate-700 dark:text-slate-300 leading-relaxed">
                  {stage === 1 &&
                    'Step 1: Establish and adjust a high-precision primary control frame (A-B-C) across the whole site.'}
                  {stage === 2 &&
                    'Step 2: Densify into secondary control stations tied directly to the primary triangle.'}
                  {stage === 3 &&
                    'Step 3: Stake building corners and utilities from local stations—any minor error is trapped inside its sub-cell.'}
                </p>
              </div>
              <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs">
                Total Error Bound: σ_total = √(σ₁² + σ₂² + ... + σₙ²)
              </div>
            </>
          ) : (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 space-y-2">
              <div className="font-bold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Why Part-to-Whole Fails</span>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                Extending measurements outward from a single small room or peg causes every angular and tape error to add up linearly until distant piers or roads miss alignment.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   4. Interactive Building Diagonal Check & Batter Board Sketch
   ============================================================================ */
const BuildingDiagonalSketch: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [lengthM, setLengthM] = useState(24);
  const [widthM, setWidthM] = useState(10);
  const [skewMm, setSkewMm] = useState(42);

  const dTheo = Math.sqrt(lengthM * lengthM + widthM * widthM);
  const skewM = skewMm / 1000;
  // Approximate diagonal difference from top edge horizontal skew
  const d1 = Math.sqrt(Math.pow(lengthM - skewM * 0.7, 2) + widthM * widthM);
  const d2 = Math.sqrt(Math.pow(lengthM + skewM * 0.7, 2) + widthM * widthM);
  const diffMm = Math.abs(d1 - d2) * 1000;
  const isPass = diffMm <= 10;

  const pxSkew = (skewMm / 100) * 18;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        dark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
          <svg viewBox="0 0 440 230" className="w-full h-auto block">
            {/* Batter Boards at corners */}
            <path d="M 65 45 L 95 45 M 65 45 L 65 75" stroke="#d97706" strokeWidth="3" />
            <path d="M 345 45 L 375 45 M 375 45 L 375 75" stroke="#d97706" strokeWidth="3" />
            <path d="M 65 185 L 95 185 M 65 155 L 65 185" stroke="#d97706" strokeWidth="3" />
            <path d="M 345 185 L 375 185 M 375 155 L 375 185" stroke="#d97706" strokeWidth="3" />

            {/* Theoretical Rectangle (dashed) */}
            <rect
              x="95"
              y="62"
              width="250"
              height="106"
              fill="none"
              stroke="#94a3b8"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />

            {/* Actual Staked Footprint with Skew */}
            <polygon
              points={`${95 + pxSkew},62 ${345 + pxSkew},62 345,168 95,168`}
              fill={isPass ? 'rgba(16,185,129,0.12)' : 'rgba(225,29,72,0.12)'}
              stroke={isPass ? '#059669' : '#e11d48'}
              strokeWidth="2.5"
            />

            {/* Diagonals */}
            <line
              x1={95 + pxSkew}
              y1="62"
              x2="345"
              y2="168"
              stroke="#4f46e5"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />
            <line
              x1="95"
              y1="168"
              x2={345 + pxSkew}
              y2="62"
              stroke="#0284c7"
              strokeWidth="1.8"
              strokeDasharray="5 3"
            />

            {/* Labels */}
            <text x="220" y="188" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={dark ? '#e2e8f0' : '#0f172a'}>
              L = {lengthM.toFixed(1)} m
            </text>
            <text x="48" y="120" textAnchor="middle" fontSize="11" fontFamily="monospace" fill={dark ? '#e2e8f0' : '#0f172a'}>
              W = {widthM.toFixed(1)} m
            </text>
            <text x="155" y="106" fontSize="10" fontWeight="700" fill="#4f46e5">
              d₁ = {d1.toFixed(3)} m
            </text>
            <text x="255" y="106" fontSize="10" fontWeight="700" fill="#0284c7">
              d₂ = {d2.toFixed(3)} m
            </text>
          </svg>
        </div>

        <div className="md:col-span-5 space-y-3 text-xs sm:text-sm">
          <div>
            <label className="flex justify-between font-semibold mb-1">
              <span>Length L</span>
              <span className="font-mono tabular-nums">{lengthM.toFixed(1)} m</span>
            </label>
            <input
              type="range"
              min={8}
              max={40}
              step={1}
              value={lengthM}
              onChange={(e) => setLengthM(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
          <div>
            <label className="flex justify-between font-semibold mb-1">
              <span>Width W</span>
              <span className="font-mono tabular-nums">{widthM.toFixed(1)} m</span>
            </label>
            <input
              type="range"
              min={5}
              max={25}
              step={1}
              value={widthM}
              onChange={(e) => setWidthM(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>
          <div>
            <label className="flex justify-between font-semibold mb-1">
              <span>Lateral Corner Skew</span>
              <span className="font-mono tabular-nums">{skewMm} mm</span>
            </label>
            <input
              type="range"
              min={0}
              max={100}
              step={2}
              value={skewMm}
              onChange={(e) => setSkewMm(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          <div
            className={`p-3 rounded-xl border space-y-1 ${
              isPass
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
            }`}
          >
            <div className="font-bold flex items-center justify-between">
              <span>{isPass ? '✓ SQUARED (≤ 10 mm)' : '✕ SKEWED (> 10 mm)'}</span>
              <span className="font-mono tabular-nums">Δd = {diffMm.toFixed(1)} mm</span>
            </div>
            <div className="text-xs font-mono opacity-85">
              Theoretical d = √(L² + W²) = {dTheo.toFixed(3)} m
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   5. Interactive L-Section & Cut/Fill Profile Sketch
   ============================================================================ */
const CutFillProfileSketch: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [chainage, setChainage] = useState(40); // 0 to 100 m

  // Sample existing ground elevations along 0..100m
  const groundRL = (x: number) =>
    102.0 + 1.4 * Math.sin((x / 100) * Math.PI * 1.65) - 0.35 * (x / 100);
  const designRL = (x: number) => 101.6 + 0.012 * x; // +1.2% uphill grade

  const curG = groundRL(chainage);
  const curD = designRL(chainage);
  const deltaH = curD - curG; // + Fill, - Cut

  const toX = (m: number) => 50 + (m / 100) * 520;
  const toY = (rl: number) => 200 - (rl - 100.0) * 42;

  const groundPts = Array.from({ length: 51 }, (_, i) => {
    const x = i * 2;
    return `${toX(x)},${toY(groundRL(x))}`;
  }).join(' ');

  const designPts = `${toX(0)},${toY(designRL(0))} ${toX(100)},${toY(designRL(100))}`;

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        dark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold">
          <Route className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
          <span>Longitudinal Profile (L-Section) · CH 0+000 to CH 0+100</span>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-rose-600 dark:text-rose-400 font-semibold">▲ CUT (ΔH &lt; 0)</span>
          <span className="text-emerald-600 dark:text-emerald-400 font-semibold">● FILL (ΔH &gt; 0)</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
        <svg viewBox="0 0 620 230" className="w-full h-auto block">
          {/* Datum Axes */}
          <line x1="50" y1="200" x2="575" y2="200" stroke="#94a3b8" strokeWidth="1" />
          <line x1="50" y1="28" x2="50" y2="200" stroke="#94a3b8" strokeWidth="1" />

          {/* Chainage Ticks */}
          {[0, 20, 40, 60, 80, 100].map((ch) => (
            <g key={ch}>
              <line
                x1={toX(ch)}
                y1="28"
                x2={toX(ch)}
                y2="204"
                stroke={dark ? '#1e293b' : '#e2e8f0'}
                strokeWidth="1"
              />
              <text
                x={toX(ch)}
                y="218"
                textAnchor="middle"
                fontSize="10"
                fontFamily="monospace"
                fill={dark ? '#94a3b8' : '#475569'}
              >
                0+{String(ch).padStart(3, '0')}
              </text>
            </g>
          ))}

          {/* Existing Ground Line */}
          <polyline fill="none" stroke="#d97706" strokeWidth="2.5" points={groundPts} />

          {/* Design Formation Line */}
          <polyline fill="none" stroke="#4f46e5" strokeWidth="2.5" points={designPts} />

          {/* Active Chainage Cursor */}
          <line
            x1={toX(chainage)}
            y1="26"
            x2={toX(chainage)}
            y2="200"
            stroke={deltaH >= 0 ? '#10b981' : '#e11d48'}
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <circle cx={toX(chainage)} cy={toY(curG)} r="5" fill="#d97706" />
          <circle cx={toX(chainage)} cy={toY(curD)} r="5" fill="#4f46e5" />

          {/* Legend */}
          <text x="64" y="40" fontSize="11" fontWeight="700" fill="#d97706">
            Existing Ground RL
          </text>
          <text x="210" y="40" fontSize="11" fontWeight="700" fill="#4f46e5">
            Design Grade (+1.2%)
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        <div className="md:col-span-6 space-y-1">
          <label className="flex justify-between text-xs sm:text-sm font-semibold">
            <span>Inspect Chainage Station</span>
            <span className="font-mono tabular-nums">CH 0+{String(chainage).padStart(3, '0')}</span>
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={2}
            value={chainage}
            onChange={(e) => setChainage(Number(e.target.value))}
            className="w-full accent-indigo-600 cursor-pointer"
          />
        </div>
        <div className="md:col-span-6 grid grid-cols-3 gap-2 text-center font-mono text-xs sm:text-sm tabular-nums">
          <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-800">
            <div className="text-[11px] text-slate-500 font-sans">Ground RL</div>
            <div className="font-bold text-amber-600">{curG.toFixed(3)} m</div>
          </div>
          <div className="p-2 rounded-lg border border-slate-200 dark:border-slate-800">
            <div className="text-[11px] text-slate-500 font-sans">Design RL</div>
            <div className="font-bold text-indigo-600 dark:text-indigo-400">{curD.toFixed(3)} m</div>
          </div>
          <div
            className={`p-2 rounded-lg border font-bold ${
              deltaH >= 0
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 text-emerald-700 dark:text-emerald-300'
                : 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 text-rose-700 dark:text-rose-300'
            }`}
          >
            <div className="text-[11px] font-sans opacity-80">
              {deltaH >= 0 ? 'FILL Stake' : 'CUT Stake'}
            </div>
            <div>
              {deltaH >= 0 ? '+' : ''}
              {deltaH.toFixed(3)} m
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ============================================================================
   6. Power Grid Flow SmartArt (Animated Energy Network)
   ============================================================================ */
const PowerGridSmartArt: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [activeStage, setActiveStage] = useState(0);

  const stages = [
    {
      title: '1. Power Generation',
      subtitle: 'Hydro Dam & Powerhouse',
      surveyTask: 'Dam axis setting out, spillway crest leveling, headrace tunnel alignment, and turbine pit anchor grid.',
    },
    {
      title: '2. Step-Up Substation',
      subtitle: 'High-Voltage Yard',
      surveyTask: 'Transformer plinth levels, gantry footing bolts, and earthing mat trench layout.',
    },
    {
      title: '3. Transmission Towers',
      subtitle: 'Overhead Corridors',
      surveyTask: 'Longitudinal profile along corridor, tower spotting, leg stub diagonal checks, and sag clearance.',
    },
    {
      title: '4. Distribution & End Users',
      subtitle: 'Industrial · Commercial · Homes',
      surveyTask: 'Substation pad grading, pole alignment, and underground cable duct as-built mapping.',
    },
  ];

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        dark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {stages.map((st, idx) => (
          <button
            key={st.title}
            type="button"
            onClick={() => setActiveStage(idx)}
            className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
              activeStage === idx
                ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                : dark
                  ? 'bg-slate-950 border-slate-800 text-slate-200 hover:border-slate-700'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <Zap className="w-3.5 h-3.5 shrink-0" />
              <span>{st.title}</span>
            </div>
            <div className={`text-xs mt-1 ${activeStage === idx ? 'text-indigo-100' : 'text-slate-500'}`}>
              {st.subtitle}
            </div>
          </button>
        ))}
      </div>

      <div
        className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
          dark ? 'bg-slate-950 border-slate-800' : 'bg-indigo-50/60 border-indigo-200'
        }`}
      >
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold text-indigo-600 dark:text-cyan-400">
            Civil Survey Responsibility · Stage {activeStage + 1} of 4
          </div>
          <div className="text-sm sm:text-base font-bold">{stages[activeStage].title}</div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            {stages[activeStage].surveyTask}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setActiveStage((s) => (s + 1) % stages.length)}
          className="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shrink-0 cursor-pointer"
        >
          Next Grid Stage →
        </button>
      </div>
    </div>
  );
};

/* ============================================================================
   7. Combined Sewer Overflow (CSO) Animated Engineering Sketch
   ============================================================================ */
const CombinedSewerSketch: React.FC<{ dark: boolean }> = ({ dark }) => {
  const [weather, setWeather] = useState<'dry' | 'storm'>('dry');

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        dark ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setWeather('dry')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              weather === 'dry' ? 'bg-emerald-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Dry Weather Flow (Normal)
          </button>
          <button
            type="button"
            onClick={() => setWeather('storm')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer ${
              weather === 'storm' ? 'bg-amber-600 text-white' : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Heavy Rainstorm (Overflow)
          </button>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Droplets className="w-4 h-4 text-sky-500" />
          <span>Invert &amp; Weir Crest Control</span>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2">
        <svg viewBox="0 0 600 185" className="w-full h-auto block">
          {/* Incoming Combined Sewer Pipe */}
          <rect x="20" y="65" width="220" height="44" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="2" />
          <text x="130" y="54" textAnchor="middle" fontSize="11" fontWeight="700" fill={dark ? '#e2e8f0' : '#0f172a'}>
            Homes + Storm Drains → Sewer
          </text>

          {/* Control Device Weir A */}
          <rect x="240" y="55" width="90" height="68" rx="8" fill="#1e293b" stroke="#0ea5e9" strokeWidth="2" />
          <text x="285" y="45" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0284c7">
            Control Weir (A)
          </text>

          {/* Route B: To Treatment Plant */}
          <path d="M 285 123 L 285 154 L 460 154" fill="none" stroke="#10b981" strokeWidth="10" />
          <rect x="460" y="130" width="122" height="42" rx="8" fill="#059669" />
          <text x="521" y="155" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            Treatment Plant (B)
          </text>

          {/* Route D: Overflow to River */}
          <path
            d="M 330 82 L 460 82"
            fill="none"
            stroke={weather === 'storm' ? '#f59e0b' : '#94a3b8'}
            strokeWidth="10"
            strokeDasharray={weather === 'storm' ? '0' : '6 4'}
          />
          <rect
            x="460"
            y="60"
            width="122"
            height="42"
            rx="8"
            fill={weather === 'storm' ? '#d97706' : '#64748b'}
          />
          <text x="521" y="85" textAnchor="middle" fontSize="11" fontWeight="700" fill="#ffffff">
            {weather === 'storm' ? 'Overflow → River (D)' : 'Overflow Dry'}
          </text>

          {/* Animated Flow Indicator */}
          <motion.circle
            animate={{ cx: [40, 270], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
            cy={weather === 'storm' ? 82 : 95}
            r="6"
            fill={weather === 'storm' ? '#f59e0b' : '#0ea5e9'}
          />
        </svg>
      </div>

      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        {weather === 'dry'
          ? 'During dry weather, normal sewage stays below the weir crest at Control Device (A) and is diverted cleanly down the interceptor pipe to the Sewage Treatment Plant (B).'
          : 'During heavy storms, excessive stormwater runoff overtops the surveyed weir crest (C), discharging excess combined flow through the open drain (D) into streams.'}
      </p>
    </div>
  );
};
