import React, { useState } from "react";
import { MapPin, Navigation, Accessibility, AlertTriangle, Check, Shield } from "lucide-react";
import { IotSensors, EmergencyMode } from "../types";

interface DigitalTwinMapProps {
  sensors: IotSensors;
  emergency: EmergencyMode;
  accessibilityOn: boolean;
  highContrast: boolean;
  selectedDestination: string;
  setSelectedDestination: (dest: string) => void;
}

export default function DigitalTwinMap({
  sensors,
  emergency,
  accessibilityOn,
  highContrast,
  selectedDestination,
  setSelectedDestination,
}: DigitalTwinMapProps) {
  const [selectedStart, setSelectedStart] = useState<string>("GateA");

  // Determine gate color based on density
  const getGateColor = (density: number, name: string) => {
    if (emergency.active || emergency.lockedZones.some(z => z.toLowerCase().includes(name.toLowerCase()))) {
      return "stroke-red-600 fill-red-500/20 animate-pulse";
    }
    if (density >= 80) return "stroke-amber-600 fill-amber-500/20";
    return "stroke-emerald-600 fill-emerald-500/20";
  };

  // Define some nodes for routing (simulated path points in 2D SVG space)
  const nodes: { [key: string]: { x: number; y: number; label: string } } = {
    GateA: { x: 200, y: 35, label: "Gate A (North Transit)" },
    GateB: { x: 365, y: 200, label: "Gate B (East VIP)" },
    GateC: { x: 200, y: 365, label: "Gate C (South Admittance)" },
    GateD: { x: 35, y: 200, label: "Gate D (West Train Hub)" },
    Sec102: { x: 130, y: 130, label: "Section 102 - Taco World" },
    Sec112: { x: 270, y: 130, label: "Section 112 - Medical 1" },
    Sec114: { x: 280, y: 160, label: "Section 114 - MetLife Grill" },
    Sec128: { x: 270, y: 270, label: "Section 128 - Veggie Corner" },
    Sec134: { x: 130, y: 270, label: "Section 134 - Medical 2" },
    Sec140: { x: 120, y: 200, label: "Section 140 - World of Beers" },
    Restroom118: { x: 200, y: 100, label: "Section 118 Restroom" },
    Restroom137: { x: 200, y: 300, label: "Section 137 Restroom" },
  };

  const getPathD = () => {
    const start = nodes[selectedStart];
    const end = nodes[selectedDestination];
    if (!start || !end) return "";

    // If emergency and GateD is blocked, route via GateA/GateB
    const blocked = emergency.active || sensors.crowdDensity.GateD > 85;

    // Build a simple 2-segment path or 3-segment path
    // Let's add an intermediate control point to simulate stadium corridors
    const midX = (start.x + end.x) / 2 + (blocked ? 40 : -20);
    const midY = (start.y + end.y) / 2 + (blocked ? -40 : 20);

    return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
  };

  return (
    <div id="digital-twin-container" className="flex flex-col h-full bg-white border border-[#DADCE0] shadow-sm rounded-2xl p-6 overflow-hidden">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
        <div>
          <h3 className="text-lg font-bold text-[#202124] flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#188038] animate-pulse"></span>
            FIFA AI Arena Digital Twin 3D View
          </h3>
          <p className="text-xs text-[#5F6368]">Interactive live sensor telemetry & smart routing engine</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {accessibilityOn && (
            <span className="text-[10px] bg-[#E8F0FE] text-[#1A73E8] px-2 py-1 rounded-full border border-[#ADCCF9] flex items-center gap-1 font-mono font-medium">
              <Accessibility size={12} /> Wheelchair Paths Active
            </span>
          )}
          {emergency.active && (
            <span className="text-[10px] bg-[#FCE8E6] text-[#C5221F] px-2 py-1 rounded-full border border-[#FAD2CF] flex items-center gap-1 font-semibold animate-pulse">
              <AlertTriangle size={12} /> Emergency Mode ON
            </span>
          )}
        </div>
      </div>

      {/* SVG Container */}
      <div className="relative flex-1 min-h-[320px] bg-[#F8F9FA] rounded-xl border border-[#DADCE0] flex items-center justify-center p-4">
        {/* Ambient grids */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#E8EAED_1px,transparent_1px),linear-gradient(to_bottom,#E8EAED_1px,transparent_1px)] bg-[size:24px_24px] opacity-40" />

        <svg
          viewBox="0 0 400 400"
          className={`w-full max-w-[340px] aspect-square select-none ${highContrast ? "contrast-150" : ""}`}
        >
          {/* DEFINITIONS for filters */}
          <defs>
            <radialGradient id="fieldGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34A853" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#188038" stopOpacity="0.05" />
            </radialGradient>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <filter id="pathGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* OUTER RING (Concourse Perimeter) */}
          <circle
            cx="200"
            cy="200"
            r="170"
            className="fill-none stroke-[#DADCE0] stroke-[4] stroke-dasharray-[6,6]"
          />
          <circle
            cx="200"
            cy="200"
            r="160"
            className="fill-[#FFFFFF]/50 stroke-[#DADCE0] stroke-[2]"
          />

          {/* INNER SEATS RING */}
          <ellipse
            cx="200"
            cy="200"
            rx="120"
            ry="90"
            className="fill-none stroke-[#E8EAED] stroke-[8]"
          />

          {/* LIVE CENTER SOCCER PITCH */}
          <rect
            x="130"
            y="155"
            width="140"
            height="90"
            rx="8"
            fill="url(#fieldGrad)"
            className="stroke-[#34A853]/20 stroke-[2]"
          />
          {/* Midline */}
          <line x1="200" y1="155" x2="200" y2="245" className="stroke-[#34A853]/15 stroke-[1.5]" />
          <circle cx="200" cy="200" r="18" className="fill-none stroke-[#34A853]/15 stroke-[1.5]" />

          {/* SECTIONS & LOCATIONS (Clickable pins) */}

          {/* Gate A - North */}
          <g
            className="cursor-pointer"
            onClick={() => setSelectedStart("GateA")}
          >
            <circle
              cx="200"
              cy="35"
              r="14"
              className={`${getGateColor(sensors.crowdDensity.GateA, "GateA")} stroke-[2] transition-all duration-300`}
            />
            <text x="200" y="39" className="fill-[#202124] font-mono text-[9px] font-bold" textAnchor="middle">
              A
            </text>
            <text x="200" y="16" className="fill-[#5F6368] text-[8px] font-mono font-semibold" textAnchor="middle">
              N: {sensors.crowdDensity.GateA}%
            </text>
          </g>

          {/* Gate B - East */}
          <g
            className="cursor-pointer"
            onClick={() => setSelectedStart("GateB")}
          >
            <circle
              cx="365"
              cy="200"
              r="14"
              className={`${getGateColor(sensors.crowdDensity.GateB, "GateB")} stroke-[2] transition-all duration-300`}
            />
            <text x="365" y="204" className="fill-[#202124] font-mono text-[9px] font-bold" textAnchor="middle">
              B
            </text>
            <text x="365" y="180" className="fill-[#5F6368] text-[8px] font-mono font-semibold" textAnchor="middle">
              E: {sensors.crowdDensity.GateB}%
            </text>
          </g>

          {/* Gate C - South */}
          <g
            className="cursor-pointer"
            onClick={() => setSelectedStart("GateC")}
          >
            <circle
              cx="200"
              cy="365"
              r="14"
              className={`${getGateColor(sensors.crowdDensity.GateC, "GateC")} stroke-[2] transition-all duration-300`}
            />
            <text x="200" y="369" className="fill-[#202124] font-mono text-[9px] font-bold" textAnchor="middle">
              C
            </text>
            <text x="200" y="390" className="fill-[#5F6368] text-[8px] font-mono font-semibold" textAnchor="middle">
              S: {sensors.crowdDensity.GateC}%
            </text>
          </g>

          {/* Gate D - West */}
          <g
            className="cursor-pointer"
            onClick={() => setSelectedStart("GateD")}
          >
            <circle
              cx="35"
              cy="200"
              r="14"
              className={`${getGateColor(sensors.crowdDensity.GateD, "GateD")} stroke-[2] transition-all duration-300`}
            />
            <text x="35" y="204" className="fill-[#202124] font-mono text-[9px] font-bold" textAnchor="middle">
              D
            </text>
            <text x="35" y="180" className="fill-[#5F6368] text-[8px] font-mono font-semibold" textAnchor="middle">
              W: {sensors.crowdDensity.GateD}%
            </text>
          </g>

          {/* Sections / Landmarks */}

          {/* Sec 102 - Taco World */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Sec102")}>
            <circle
              cx="130"
              cy="130"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Sec102" ? "stroke-[#F9AB00] fill-[#FEF7E0]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="130" y="133" className="text-[7px]" textAnchor="middle">🌮</text>
          </g>

          {/* Sec 112 - Medical Station 1 */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Sec112")}>
            <circle
              cx="270"
              cy="130"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Sec112" ? "stroke-[#D93025] fill-[#FCE8E6]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="270" y="133" className="fill-[#D93025] text-[8px] font-bold" textAnchor="middle">+</text>
          </g>

          {/* Restroom near Section 118 */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Restroom118")}>
            <circle
              cx="200"
              cy="100"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Restroom118" ? "stroke-[#1A73E8] fill-[#E8F0FE]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="200" y="103" className="fill-[#1A73E8] text-[7px] font-bold" textAnchor="middle">WC</text>
          </g>

          {/* Restroom near Section 137 */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Restroom137")}>
            <circle
              cx="200"
              cy="300"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Restroom137" ? "stroke-[#1A73E8] fill-[#E8F0FE]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="200" y="303" className="fill-[#1A73E8] text-[7px] font-bold" textAnchor="middle">WC</text>
          </g>

          {/* Sec 114 - MetLife Grill */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Sec114")}>
            <circle
              cx="280"
              cy="160"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Sec114" ? "stroke-[#F9AB00] fill-[#FEF7E0]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="280" y="163" className="text-[7px]" textAnchor="middle">🍔</text>
          </g>

          {/* Sec 128 - Veggie Corner */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Sec128")}>
            <circle
              cx="270"
              cy="270"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Sec128" ? "stroke-[#137333] fill-[#E6F4EA]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="270" y="273" className="text-[7px]" textAnchor="middle">🥗</text>
          </g>

          {/* Sec 134 - Medical Station 2 */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Sec134")}>
            <circle
              cx="130"
              cy="270"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Sec134" ? "stroke-[#D93025] fill-[#FCE8E6]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="130" y="273" className="fill-[#D93025] text-[8px] font-bold" textAnchor="middle">+</text>
          </g>

          {/* Sec 140 - World of Beers */}
          <g className="cursor-pointer" onClick={() => setSelectedDestination("Sec140")}>
            <circle
              cx="120"
              cy="200"
              r="10"
              className={`stroke-[1.5] ${selectedDestination === "Sec140" ? "stroke-[#F9AB00] fill-[#FEF7E0]" : "stroke-[#DADCE0] fill-[#F1F3F4]"}`}
            />
            <text x="120" y="203" className="text-[7px]" textAnchor="middle">🍺</text>
          </g>

          {/* DYNAMIC PATH LAYOUT */}
          {getPathD() && (
            <path
              d={getPathD()}
              fill="none"
              stroke={emergency.active ? "#d93025" : accessibilityOn ? "#1a73e8" : "#188038"}
              strokeWidth={accessibilityOn ? "4" : "3"}
              strokeLinecap="round"
              strokeDasharray={accessibilityOn ? "4,6" : "6,6"}
              className="animate-[dash_1.5s_linear_infinite]"
              style={{
                strokeDashoffset: 12,
              }}
              filter="url(#pathGlow)"
            />
          )}

          {/* Highlight markers */}
          {nodes[selectedStart] && (
            <circle
              cx={nodes[selectedStart].x}
              cy={nodes[selectedStart].y}
              r="4"
              className="fill-[#1A73E8] animate-ping"
            />
          )}
          {nodes[selectedDestination] && (
            <circle
              cx={nodes[selectedDestination].x}
              cy={nodes[selectedDestination].y}
              r="4"
              className="fill-[#188038] animate-ping"
            />
          )}
        </svg>
      </div>

      {/* Path selection info */}
      <div className="mt-4 bg-[#F8F9FA] rounded-xl border border-[#DADCE0] p-3 flex flex-col gap-2">
        <div className="flex justify-between text-xs text-[#5F6368]">
          <span>Route Start (Click Map Circle to Change):</span>
          <span className="text-[#202124] font-medium">{nodes[selectedStart]?.label}</span>
        </div>
        <div className="flex justify-between text-xs text-[#5F6368]">
          <span>Route Destination (Select Category Above):</span>
          <span className="text-[#137333] font-semibold">{nodes[selectedDestination]?.label || "None selected"}</span>
        </div>
        <div className="border-t border-[#E8EAED] pt-2 flex items-center justify-between">
          <span className="text-[11px] text-[#5F6368] flex items-center gap-1">
            <Navigation size={12} className="text-[#137333] animate-pulse" />
            {emergency.active
              ? "Evacuation route calculated (Safest exit highlighted)"
              : accessibilityOn
              ? "Adaptive low-stairway corridor route calculated"
              : "Direct level corridor route calculated"}
          </span>
          <span className="text-xs bg-[#E8EAED] px-2 py-0.5 rounded text-[#3C4043] font-mono">
            {accessibilityOn ? "320m • Elevator Avail" : "245m • ~3 mins"}
          </span>
        </div>
      </div>

      {/* Quick Location Selectors */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          onClick={() => setSelectedDestination("Sec112")}
          className={`text-xs px-2 py-1.5 rounded-lg border text-left flex items-center gap-2 transition-all ${selectedDestination === "Sec112" ? "bg-[#FCE8E6] text-[#C5221F] border-[#FAD2CF] font-semibold" : "bg-[#F1F3F4] text-[#3C4043] border-[#DADCE0] hover:bg-[#E8EAED]"}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#D93025]"></span>
          Nearest Medical Aid
        </button>
        <button
          onClick={() => setSelectedDestination("Sec102")}
          className={`text-xs px-2 py-1.5 rounded-lg border text-left flex items-center gap-2 transition-all ${selectedDestination === "Sec102" ? "bg-[#FEF7E0] text-[#B06000] border-[#FEEFC3] font-semibold" : "bg-[#F1F3F4] text-[#3C4043] border-[#DADCE0] hover:bg-[#E8EAED]"}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F9AB00]"></span>
          Taco World (GF available)
        </button>
        <button
          onClick={() => setSelectedDestination("Restroom118")}
          className={`text-xs px-2 py-1.5 rounded-lg border text-left flex items-center gap-2 transition-all ${selectedDestination === "Restroom118" ? "bg-[#E8F0FE] text-[#1A73E8] border-[#ADCCF9] font-semibold" : "bg-[#F1F3F4] text-[#3C4043] border-[#DADCE0] hover:bg-[#E8EAED]"}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#1A73E8]"></span>
          Restrooms Section 118
        </button>
        <button
          onClick={() => setSelectedDestination("Sec114")}
          className={`text-xs px-2 py-1.5 rounded-lg border text-left flex items-center gap-2 transition-all ${selectedDestination === "Sec114" ? "bg-[#FEF7E0] text-[#B06000] border-[#FEEFC3] font-semibold" : "bg-[#F1F3F4] text-[#3C4043] border-[#DADCE0] hover:bg-[#E8EAED]"}`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F9AB00]"></span>
          MetLife Grill Burger
        </button>
      </div>

      <style>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -40;
          }
        }
      `}</style>
    </div>
  );
}
