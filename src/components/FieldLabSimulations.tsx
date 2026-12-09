import React, { useState } from 'react';
import { Chapter1Visuals } from './Chapter1Visuals';
import { MathRenderer } from './MathRenderer';
import { Compass, Layers, Ruler, Route } from 'lucide-react';

export type LabTab = 'setting-out' | 'whole-to-part' | 'diagonal-check' | 'cut-fill';

interface FieldLabSimulationsProps {
  initialTab?: LabTab;
}

export const FieldLabSimulations: React.FC<FieldLabSimulationsProps> = ({
  initialTab = 'setting-out',
}) => {
  const [activeTab, setActiveTab] = useState<LabTab>(initialTab);

  // Interactive Polar Stakeout & Grade Calculator State
  const [stationE, setStationE] = useState(500.0);
  const [stationN, setStationN] = useState(1000.0);
  const [targetE, setTargetE] = useState(524.0);
  const [targetN, setTargetN] = useState(1018.0);
  const [designRL, setDesignRL] = useState(1342.5);
  const [groundRL, setGroundRL] = useState(1343.18);

  const dE = targetE - stationE;
  const dN = targetN - stationN;
  const distH = Math.sqrt(dE * dE + dN * dN);
  let azimuthDeg = (Math.atan2(dE, dN) * 180) / Math.PI;
  if (azimuthDeg < 0) azimuthDeg += 360;
  const deltaH = designRL - groundRL;

  const tabs: { id: LabTab; label: string; icon: React.ReactNode }[] = [
    { id: 'setting-out', label: 'Polar Stakeout & Cut/Fill', icon: <Compass className="w-4 h-4" /> },
    { id: 'whole-to-part', label: 'Whole-to-Part Control', icon: <Layers className="w-4 h-4" /> },
    { id: 'diagonal-check', label: 'Diagonal Squaring Check', icon: <Ruler className="w-4 h-4" /> },
    { id: 'cut-fill', label: 'L-Section Grade Profile', icon: <Route className="w-4 h-4" /> },
  ];

  // Normalize SVG vector coordinates for live stakeout diagram
  const maxSpan = Math.max(Math.abs(dE), Math.abs(dN), 25);
  const pxScale = 85 / maxSpan;
  const cx = 140;
  const cy = 135;
  const tx = cx + dE * pxScale;
  const ty = cy - dN * pxScale;

  return (
    <section className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
        <div className="space-y-1.5 border-b border-slate-200 pb-4">
          <div className="text-xs font-mono font-semibold text-indigo-700">
            Interactive Engineering Simulations · Chapter 1 Field Lab
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Construction Survey &amp; Setting-Out Workbench
          </h1>
          <p className="text-sm text-slate-600 max-w-3xl">
            Experiment with Total Station polar stakeout coordinates, Whole-to-Part error containment, foundation diagonal squaring, and longitudinal Cut/Fill grading.
          </p>
        </div>

        {/* Segmented Tab Bar */}
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 flex-wrap">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTab(t.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === t.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          ))}
        </div>

        {/* Simulation Stage */}
        {activeTab === 'setting-out' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Stage: Live Vector Canvas + Formulas */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <svg viewBox="0 0 280 260" className="w-full max-h-[300px] block mx-auto">
                  {/* Grid */}
                  <line x1="20" y1={cy} x2="260" y2={cy} stroke="#cbd5e1" strokeWidth="1" />
                  <line x1={cx} y1="20" x2={cx} y2="245" stroke="#cbd5e1" strokeWidth="1" />
                  <text x={cx + 5} y="28" fontSize="10" fontFamily="monospace" fill="#475569">
                    N (+)
                  </text>
                  <text x="242" y={cy - 6} fontSize="10" fontFamily="monospace" fill="#475569">
                    E (+)
                  </text>

                  {/* Stakeout Ray */}
                  <line
                    x1={cx}
                    y1={cy}
                    x2={tx}
                    y2={ty}
                    stroke="#4f46e5"
                    strokeWidth="2.5"
                    strokeDasharray="5 3"
                  />

                  {/* Instrument Station */}
                  <circle cx={cx} cy={cy} r="6" fill="#4f46e5" />
                  <text x={cx - 8} y={cy + 18} fontSize="10" fontWeight="700" fill="#1e293b">
                    Occupied Stn
                  </text>

                  {/* Target Peg */}
                  <circle cx={tx} cy={ty} r="6" fill={deltaH >= 0 ? '#059669' : '#e11d48'} />
                  <text
                    x={tx + 8}
                    y={ty - 6}
                    fontSize="10"
                    fontWeight="700"
                    fill={deltaH >= 0 ? '#059669' : '#e11d48'}
                  >
                    Stake P
                  </text>
                </svg>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                <MathRenderer
                  math={`D_H = \\sqrt{(${dE.toFixed(2)})^2 + (${dN.toFixed(2)})^2} = ${distH.toFixed(3)}\\text{ m}, \\quad \\alpha = ${azimuthDeg.toFixed(2)}^\\circ`}
                  display
                  label="Live Polar Stakeout Computation"
                />
              </div>
            </div>

            {/* Right Control Deck */}
            <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 space-y-4">
              <h3 className="font-bold text-base text-slate-900">
                Station &amp; Design Parameters
              </h3>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Station Easting (m)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={stationE}
                    onChange={(e) => setStationE(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Station Northing (m)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={stationN}
                    onChange={(e) => setStationN(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Design Target E (m)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={targetE}
                    onChange={(e) => setTargetE(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Design Target N (m)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={targetN}
                    onChange={(e) => setTargetN(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Design Formation RL (m)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={designRL}
                    onChange={(e) => setDesignRL(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Existing Ground RL (m)
                  </label>
                  <input
                    type="number"
                    step="0.05"
                    value={groundRL}
                    onChange={(e) => setGroundRL(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-3 font-mono text-xs sm:text-sm tabular-nums">
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-[11px] font-sans text-slate-500">Horizontal Dist D_H</div>
                  <div className="font-bold text-indigo-700">{distH.toFixed(3)} m</div>
                </div>
                <div className="p-3 rounded-xl bg-white border border-slate-200">
                  <div className="text-[11px] font-sans text-slate-500">Bearing α</div>
                  <div className="font-bold text-indigo-700">{azimuthDeg.toFixed(2)}°</div>
                </div>
                <div
                  className={`col-span-2 p-3 rounded-xl border font-bold flex items-center justify-between ${
                    deltaH >= 0
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-rose-50 border-rose-300 text-rose-900'
                  }`}
                >
                  <span className="font-sans">
                    {deltaH >= 0 ? '● FILL REQUIRED' : '▲ CUT EXCAVATION'}
                  </span>
                  <span>
                    {deltaH >= 0 ? '+' : ''}
                    {deltaH.toFixed(3)} m
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'whole-to-part' && <Chapter1Visuals sketchKey="whole-to-part" />}
        {activeTab === 'diagonal-check' && <Chapter1Visuals sketchKey="building-diagonal-check" />}
        {activeTab === 'cut-fill' && <Chapter1Visuals sketchKey="cut-fill-profile" />}
      </div>
    </section>
  );
};
