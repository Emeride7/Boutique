import { useMemo, useState } from "react";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import {
  INTERSECTION_SCENARIOS,
  type Direction,
  type IntersectionScenario,
  type SimSign,
} from "../data/simulatorScenarios";

interface SimulatorViewProps {
  solvedScenarios: string[];
  onMarkScenarioSolved: (scenarioId: string) => void;
}

function renderRoadSignBadge(sign: SimSign) {
  const posMap: Record<Direction, { x: number; y: number }> = {
    S: { x: 248, y: 244 },
    N: { x: 118, y: 112 },
    E: { x: 248, y: 112 },
    W: { x: 118, y: 244 },
  };
  const { x, y } = posMap[sign.arm];

  switch (sign.type) {
    case "stop":
      return (
        <g transform={`translate(${x}, ${y})`}>
          <polygon
            points="7,0 19,0 26,7 26,19 19,26 7,26 0,19 0,7"
            fill="#DC2626"
            stroke="#fff"
            strokeWidth="2"
          />
          <text x="13" y="16" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#fff">
            STOP
          </text>
        </g>
      );
    case "yield":
    case "roundabout":
      return (
        <g transform={`translate(${x}, ${y})`}>
          <polygon
            points="2,3 24,3 13,23"
            fill={sign.type === "roundabout" ? "#EFF6FF" : "#fff"}
            stroke="#DC2626"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        </g>
      );
    case "priority":
      return (
        <g transform={`translate(${x}, ${y})`}>
          <polygon
            points="13,1 25,13 13,25 1,13"
            fill="#FACC15"
            stroke="#fff"
            strokeWidth="2.5"
          />
        </g>
      );
    case "green_light":
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x="4" y="0" width="16" height="28" rx="4" fill="#1E293B" />
          <circle cx="12" cy="7" r="3" fill="#475569" />
          <circle cx="12" cy="14" r="3" fill="#475569" />
          <circle cx="12" cy="21" r="3.5" fill="#22C55E" />
        </g>
      );
    case "red_light":
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x="4" y="0" width="16" height="28" rx="4" fill="#1E293B" />
          <circle cx="12" cy="7" r="3.5" fill="#EF4444" />
          <circle cx="12" cy="14" r="3" fill="#475569" />
          <circle cx="12" cy="21" r="3" fill="#475569" />
        </g>
      );
    case "blinking_orange":
      return (
        <g transform={`translate(${x}, ${y})`}>
          <rect x="4" y="0" width="16" height="28" rx="4" fill="#1E293B" />
          <circle cx="12" cy="7" r="3" fill="#475569" />
          <circle cx="12" cy="14" r="4" fill="#F59E0B" />
          <circle cx="12" cy="21" r="3" fill="#475569" />
        </g>
      );
    default:
      return null;
  }
}

function IntersectionCanvas({
  scenario,
  selectedOrder,
  onToggleVehicle,
}: {
  scenario: IntersectionScenario;
  selectedOrder: string[];
  onToggleVehicle: (id: string) => void;
}) {
  const vehiclePositions: Record<Direction, { cx: number; cy: number; rot: number; arrow: string }> = {
    S: { cx: 212, cy: 290, rot: 0, arrow: "M212,265 L212,238" },
    N: { cx: 168, cy: 90, rot: 180, arrow: "M168,115 L168,142" },
    E: { cx: 290, cy: 168, rot: -90, arrow: "M265,168 L238,168" },
    W: { cx: 90, cy: 212, rot: 90, arrow: "M115,212 L142,212" },
  };

  return (
    <svg
      viewBox="0 0 380 380"
      className="mx-auto w-full max-w-[420px] rounded-xl border border-slate-200 bg-emerald-950/10 dark:border-slate-700 dark:bg-slate-950"
      role="img"
      aria-label={`Schéma interactif : ${scenario.title}`}
    >
      {/* Green grass quadrants */}
      <rect width="380" height="380" fill="#E2E8F0" className="dark:fill-slate-900" />

      {/* Asphalt roads */}
      <rect x="145" y="0" width="90" height="380" fill="#334155" />
      <rect x="0" y="145" width="380" height="90" fill="#334155" />

      {/* Roundabout island if applicable */}
      {scenario.layout === "roundabout" && (
        <>
          <circle cx="190" cy="190" r="78" fill="#334155" />
          <circle cx="190" cy="190" r="32" fill="#047857" stroke="#CBD5E1" strokeWidth="3" />
          <path
            d="M190,145 A45,45 0 0,1 235,190"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <path
            d="M190,235 A45,45 0 0,1 145,190"
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
        </>
      )}

      {/* Center dashed lane lines */}
      {scenario.layout === "cross" && (
        <>
          <line x1="190" y1="8" x2="190" y2="138" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 8" />
          <line x1="190" y1="242" x2="190" y2="372" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 8" />
          <line x1="8" y1="190" x2="138" y2="190" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 8" />
          <line x1="242" y1="190" x2="372" y2="190" stroke="#F8FAFC" strokeWidth="2.5" strokeDasharray="8 8" />
        </>
      )}

      {/* Road signs */}
      {scenario.signs.map((s, idx) => (
        <g key={`${s.arm}-${idx}`}>{renderRoadSignBadge(s)}</g>
      ))}

      {/* Traffic Agent in center if present */}
      {scenario.hasAgentStopForNS && (
        <g transform="translate(190, 190)">
          <circle cx="0" cy="0" r="14" fill="#FACC15" stroke="#0F172A" strokeWidth="2" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="0" r="6" fill="#0F172A" />
          <text x="0" y="25" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#FACC15">
            AGENT
          </text>
        </g>
      )}

      {/* Vehicles */}
      {scenario.vehicles.map((v) => {
        const pos = vehiclePositions[v.from];
        const orderPos = selectedOrder.indexOf(v.id);
        const isSelected = orderPos !== -1;

        return (
          <g
            key={v.id}
            onClick={() => onToggleVehicle(v.id)}
            className="cursor-pointer"
          >
            {/* Direction Arrow */}
            {v.intent === "left" && v.from === "N" ? (
              <path
                d="M168,115 L168,162 Q168,185 202,185"
                fill="none"
                stroke="#FACC15"
                strokeWidth="3"
                strokeDasharray="4 3"
              />
            ) : (
              <path d={pos.arrow} stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
            )}

            {/* Car Body */}
            <g transform={`translate(${pos.cx}, ${pos.cy}) rotate(${pos.rot})`}>
              <rect
                x="-15"
                y="-24"
                width="30"
                height="48"
                rx="7"
                fill={v.color}
                stroke={isSelected ? "#FACC15" : "#fff"}
                strokeWidth={isSelected ? "3.5" : "2"}
              />
              <rect x="-11" y="-15" width="22" height="11" rx="2" fill="#0F172A" fillOpacity="0.6" />
              <circle cx="-10" cy="-22" r="2.5" fill="#FEF08A" />
              <circle cx="10" cy="-22" r="2.5" fill="#FEF08A" />
            </g>

            {/* Vehicle ID Pill */}
            <circle
              cx={pos.cx}
              cy={pos.cy}
              r="11"
              fill="#0F172A"
              stroke="#fff"
              strokeWidth="1.5"
            />
            <text
              x={pos.cx}
              y={pos.cy + 4}
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill="#fff"
            >
              {v.id}
            </text>

            {/* Order Badge if selected */}
            {isSelected && (
              <g transform={`translate(${pos.cx + 16}, ${pos.cy - 20})`}>
                <circle cx="0" cy="0" r="10" fill="#FACC15" stroke="#0F172A" strokeWidth="1.5" />
                <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0F172A">
                  {orderPos + 1}
                </text>
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function SimulatorView({ solvedScenarios, onMarkScenarioSolved }: SimulatorViewProps) {
  const [activeTab, setActiveTab] = useState<"intersections" | "distances" | "alcohol">("intersections");

  // Intersection simulator state
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [selectedOrder, setSelectedOrder] = useState<string[]>([]);
  const [checkedStatus, setCheckedStatus] = useState<"idle" | "correct" | "wrong">("idle");

  // Distance calculator state
  const [speedKmh, setSpeedKmh] = useState(50);
  const [roadCondition, setRoadCondition] = useState<"dry" | "wet" | "worn">("dry");
  const [reactionSec, setReactionSec] = useState<1 | 2>(1);

  // Blood alcohol calculator state (Widmark estimate)
  const [weightKg, setWeightKg] = useState(70);
  const [profileSex, setProfileSex] = useState<"male" | "female">("male");
  const [drinksCount, setDrinksCount] = useState(2);
  const [hoursElapsed, setHoursElapsed] = useState(0);

  const scenario = INTERSECTION_SCENARIOS[scenarioIdx];

  const handleSelectScenario = (idx: number) => {
    setScenarioIdx(idx);
    setSelectedOrder([]);
    setCheckedStatus("idle");
  };

  const handleToggleVehicle = (vehicleId: string) => {
    if (checkedStatus !== "idle") {
      setCheckedStatus("idle");
    }
    setSelectedOrder((prev) =>
      prev.includes(vehicleId) ? prev.filter((id) => id !== vehicleId) : [...prev, vehicleId]
    );
  };

  const handleValidateOrder = () => {
    const isMatch = scenario.correctOrder.some(
      (valid) =>
        valid.length === selectedOrder.length &&
        valid.every((v, i) => v === selectedOrder[i])
    );
    setCheckedStatus(isMatch ? "correct" : "wrong");
    if (isMatch) {
      onMarkScenarioSolved(scenario.id);
    }
  };

  // Distance math (standard highway-code physics)
  const distances = useMemo(() => {
    const speedMs = speedKmh / 3.6;
    const reactionDist = Math.round(speedMs * reactionSec);
    // Dry asphalt deceleration ~ 7.0 m/s², wet ~ 3.5 m/s², worn tires + wet ~ 2.6 m/s²
    const frictionFactor = roadCondition === "dry" ? 1 : roadCondition === "wet" ? 2 : 2.6;
    const brakingDist = Math.round(((speedMs * speedMs) / (2 * 7.0)) * frictionFactor);
    const totalStoppingDist = reactionDist + brakingDist;
    const twoSecGap = Math.round(speedMs * 2);
    return { reactionDist, brakingDist, totalStoppingDist, twoSecGap };
  }, [speedKmh, roadCondition, reactionSec]);

  // Widmark BAC estimate (1 standard drink = 10g pure ethanol; elimination ~ 0.15 g/L/h)
  const bacStats = useMemo(() => {
    const r = profileSex === "male" ? 0.68 : 0.55;
    const peakBac = (drinksCount * 10) / (weightKg * r);
    const currentBac = Math.max(0, peakBac - hoursElapsed * 0.15);
    const hoursToZero = currentBac > 0 ? currentBac / 0.15 : 0;
    const hoursToLegal = currentBac > 0.5 ? (currentBac - 0.5) / 0.15 : 0;
    return {
      peakBac,
      currentBac,
      hoursToZero,
      hoursToLegal,
      isBeninDelit: currentBac >= 0.8,
      isRiskZone: currentBac >= 0.5 && currentBac < 0.8,
    };
  }, [weightKg, profileSex, drinksCount, hoursElapsed]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
            Simulateur interactif
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Entraînez-vous aux priorités aux intersections et visualisez vos distances d’arrêt réelles.
          </p>
        </div>

        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab("intersections")}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === "intersections"
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            Priorités aux carrefours ({solvedScenarios.length}/{INTERSECTION_SCENARIOS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("distances")}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === "distances"
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            Distances d’arrêt
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("alcohol")}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
              activeTab === "alcohol"
                ? "bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-white"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            }`}
          >
            Alcoolémie
          </button>
        </div>
      </div>

      {/* TAB 1: INTERSECTIONS */}
      {activeTab === "intersections" && (
        <div className="space-y-6">
          {/* Scenario Selector Strip */}
          <div className="flex flex-wrap gap-2">
            {INTERSECTION_SCENARIOS.map((sc, i) => {
              const active = i === scenarioIdx;
              const solved = solvedScenarios.includes(sc.id);
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectScenario(i)}
                  className={`cursor-pointer whitespace-nowrap rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    active
                      ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  }`}
                >
                  Scénario {i + 1}
                  {solved ? " ✓" : ""}
                </button>
              );
            })}
          </div>

          {/* 2-Zone Sandbox */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Zone: Interactive SVG Stage */}
            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
              <IntersectionCanvas
                scenario={scenario}
                selectedOrder={selectedOrder}
                onToggleVehicle={handleToggleVehicle}
              />
              <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">
                Cliquez sur les véhicules sur le schéma (ou sur les boutons ci-contre) dans l’ordre de passage.
              </p>
            </div>

            {/* Right Zone: Control & Concept Deck */}
            <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {scenario.difficulty} · {scenario.lawRef}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {scenario.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {scenario.situation}
                </p>
              </div>

              {/* Vehicle Order Picker */}
              <div className="space-y-2.5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Définir l’ordre de passage :
                </p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {scenario.vehicles.map((v) => {
                    const orderIdx = selectedOrder.indexOf(v.id);
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => handleToggleVehicle(v.id)}
                        className={`flex cursor-pointer items-center justify-between rounded-lg border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                          orderIdx !== -1
                            ? "border-emerald-700 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200"
                            : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        }`}
                      >
                        <span className="truncate">{v.label}</span>
                        <span className="ml-2 font-mono text-xs">
                          {orderIdx !== -1 ? `#${orderIdx + 1}` : "—"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Current Sequence & Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <p className="font-mono text-sm text-slate-700 dark:text-slate-300">
                  Ordre choisi :{" "}
                  <span className="font-semibold">
                    {selectedOrder.length > 0 ? selectedOrder.join(" → ") : "Aucun"}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedOrder([]);
                      setCheckedStatus("idle");
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Effacer
                  </button>
                  <button
                    type="button"
                    disabled={selectedOrder.length !== scenario.vehicles.length}
                    onClick={handleValidateOrder}
                    className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                  >
                    Vérifier l’ordre
                  </button>
                </div>
              </div>

              {/* Result Feedback */}
              {checkedStatus !== "idle" && (
                <div
                  className={`rounded-xl border p-4 ${
                    checkedStatus === "correct"
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100"
                      : "border-red-200 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100"
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {checkedStatus === "correct" ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                        <span>Ordre exact : {selectedOrder.join(" → ")}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="h-4 w-4 text-red-700 dark:text-red-400" />
                        <span>
                          Ordre attendu : {scenario.correctOrder[0].join(" → ")}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed opacity-90">{scenario.explanation}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: STOPPING DISTANCES SIMULATOR */}
      {activeTab === "distances" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Stage: Proportional Visual Bar & Telemetry */}
          <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Visualisation de la distance d’arrêt
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Observez l’impact réel de la vitesse, de la pluie et de l’attention sur la distance nécessaire pour stopper votre véhicule.
              </p>
            </div>

            {/* 3 Numeric Readouts */}
            <div className="grid grid-cols-3 gap-4">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Temps de réaction
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-amber-700 tabular-nums dark:text-amber-400">
                  {distances.reactionDist} m
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Freinage
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-red-700 tabular-nums dark:text-red-400">
                  {distances.brakingDist} m
                </p>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-800 dark:bg-emerald-950/40">
                <p className="text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  Arrêt total
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-emerald-800 tabular-nums dark:text-emerald-300">
                  {distances.totalStoppingDist} m
                </p>
              </div>
            </div>

            {/* Scaled Road Strip */}
            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-900 p-5 text-white dark:border-slate-700">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Point de perception du danger (0 m)</span>
                <span className="font-mono tabular-nums">Échelle max : 250 m</span>
              </div>

              <div className="flex h-10 w-full overflow-hidden rounded-lg bg-slate-800">
                <div
                  className="flex items-center justify-center bg-amber-500 text-xs font-bold text-slate-950 transition-all duration-200"
                  style={{ width: `${Math.min(100, (distances.reactionDist / 250) * 100)}%` }}
                  title={`Réaction : ${distances.reactionDist} m`}
                >
                  {distances.reactionDist >= 12 ? `${distances.reactionDist}m` : ""}
                </div>
                <div
                  className="flex items-center justify-center bg-red-600 text-xs font-bold text-white transition-all duration-200"
                  style={{ width: `${Math.min(100, (distances.brakingDist / 250) * 100)}%` }}
                  title={`Freinage : ${distances.brakingDist} m`}
                >
                  {distances.brakingDist >= 15 ? `${distances.brakingDist}m` : ""}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-amber-500" />
                  Distance de réaction ({reactionSec} s)
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded bg-red-600" />
                  Distance de freinage
                </span>
              </div>
            </div>

            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300">
              <p>
                À <span className="font-mono font-semibold">{speedKmh} km/h</span>, l’intervalle de sécurité
                minimal de 2 secondes correspond à environ{" "}
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                  {distances.twoSecGap} mètres
                </span>{" "}
                derrière le véhicule précédent.
              </p>
            </div>
          </div>

          {/* Right Controls */}
          <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="speed-slider" className="text-sm font-semibold text-slate-900 dark:text-white">
                  Vitesse du véhicule
                </label>
                <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {speedKmh} km/h
                </span>
              </div>
              <input
                id="speed-slider"
                type="range"
                min={20}
                max={130}
                step={5}
                value={speedKmh}
                onChange={(e) => setSpeedKmh(Number(e.target.value))}
                className="mt-3 w-full accent-emerald-700"
              />
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  { v: 30, label: "30 km/h (École)" },
                  { v: 50, label: "50 km/h (Ville)" },
                  { v: 90, label: "90 km/h (Route)" },
                ].map((preset) => (
                  <button
                    key={preset.v}
                    type="button"
                    onClick={() => setSpeedKmh(preset.v)}
                    className={`cursor-pointer rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      speedKmh === preset.v
                        ? "border-emerald-700 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-300"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                État de la chaussée et des pneus
              </p>
              <div className="mt-2.5 grid grid-cols-3 gap-2">
                {[
                  { id: "dry" as const, label: "Route sèche" },
                  { id: "wet" as const, label: "Pluie (×2)" },
                  { id: "worn" as const, label: "Pneus usés" },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setRoadCondition(opt.id)}
                    className={`cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                      roadCondition === opt.id
                        ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                État du conducteur (Temps de réaction)
              </p>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setReactionSec(1)}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    reactionSec === 1
                      ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  Vigilant (1,0 s)
                </button>
                <button
                  type="button"
                  onClick={() => setReactionSec(2)}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    reactionSec === 2
                      ? "border-amber-700 bg-amber-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  Fatigue / Téléphone (2,0 s)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: ALCOHOL & ELIMINATION SIMULATOR */}
      {activeTab === "alcohol" && (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Simulateur d’alcoolémie et d’élimination
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Estimez votre taux d’alcoolémie théorique (formule de Widmark) et le temps réel nécessaire pour revenir à 0,00 g/L.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div
                className={`rounded-lg border p-4 ${
                  bacStats.isBeninDelit
                    ? "border-red-300 bg-red-50 dark:border-red-800 dark:bg-red-950/40"
                    : bacStats.isRiskZone
                      ? "border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/40"
                      : "border-emerald-200 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/40"
                }`}
              >
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300">
                  Taux estimé actuel
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {bacStats.currentBac.toFixed(2)} g/L
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Retour sous 0,5 g/L
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {bacStats.hoursToLegal.toFixed(1)} h
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Élimination totale (0 g/L)
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {bacStats.hoursToZero.toFixed(1)} h
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
              {bacStats.isBeninDelit ? (
                <p>
                  <span className="font-bold text-red-700 dark:text-red-400">
                    Délit routier (Article 117 — Loi n° 2026-18) :
                  </span>{" "}
                  à partir de 0,80 g/L de sang (0,40 mg/L d’air expiré), la conduite constitue un délit pénal. Ne prenez pas le volant.
                </p>
              ) : bacStats.currentBac > 0 ? (
                <p>
                  <span className="font-bold text-amber-700 dark:text-amber-400">
                    Vigilance altérée :
                  </span>{" "}
                  même sous le seuil délictuel, le champ visuel rétrécit et le temps de réaction augmente fortement. Ni le café, ni l’eau froide, ni le sport n’accélèrent l’élimination (~0,15 g/L par heure).
                </p>
              ) : (
                <p>
                  <span className="font-bold text-emerald-700 dark:text-emerald-400">
                    Taux nul (0,00 g/L) :
                  </span>{" "}
                  le seul niveau totalement sûr avant de conduire au Bénin.
                </p>
              )}
            </div>
          </div>

          <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">Profil</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setProfileSex("male")}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    profileSex === "male"
                      ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                      : "border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  Homme (coeff. 0,68)
                </button>
                <button
                  type="button"
                  onClick={() => setProfileSex("female")}
                  className={`cursor-pointer rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    profileSex === "female"
                      ? "border-emerald-700 bg-emerald-700 text-white dark:border-emerald-500 dark:bg-emerald-600"
                      : "border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  }`}
                >
                  Femme (coeff. 0,55)
                </button>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="weight-slider" className="text-sm font-semibold text-slate-900 dark:text-white">
                  Poids corporel
                </label>
                <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {weightKg} kg
                </span>
              </div>
              <input
                id="weight-slider"
                type="range"
                min={45}
                max={120}
                step={5}
                value={weightKg}
                onChange={(e) => setWeightKg(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="drinks-slider" className="text-sm font-semibold text-slate-900 dark:text-white">
                  Verres standards (10 g d’alcool chacun)
                </label>
                <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {drinksCount} verre{drinksCount > 1 ? "s" : ""}
                </span>
              </div>
              <input
                id="drinks-slider"
                type="range"
                min={0}
                max={8}
                step={1}
                value={drinksCount}
                onChange={(e) => setDrinksCount(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Repère : 1 grande bouteille de bière 65 cl (~5°) équivaut à environ 2,5 verres standards.
              </p>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label htmlFor="hours-slider" className="text-sm font-semibold text-slate-900 dark:text-white">
                  Temps écoulé depuis le premier verre
                </label>
                <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums dark:text-emerald-400">
                  {hoursElapsed} h
                </span>
              </div>
              <input
                id="hours-slider"
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={hoursElapsed}
                onChange={(e) => setHoursElapsed(Number(e.target.value))}
                className="mt-2 w-full accent-emerald-700"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
