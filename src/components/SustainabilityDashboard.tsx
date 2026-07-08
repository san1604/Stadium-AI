import React, { useState, useEffect } from "react";
import { Leaf, Droplets, Zap, Trash, Globe, Sparkles, RefreshCw } from "lucide-react";
import { IotSensors, SustainabilityRecommendation } from "../types";

interface SustainabilityDashboardProps {
  sensors: IotSensors;
}

export default function SustainabilityDashboard({ sensors }: SustainabilityDashboardProps) {
  const [recommendations, setRecommendations] = useState<SustainabilityRecommendation[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/sustainability/recommendations");
      if (res.ok) {
        const data = await res.json();
        setRecommendations(data);
      }
    } catch (err) {
      console.error("Failed to fetch sustainability insights:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  return (
    <div id="sustainability-dashboard" className="flex flex-col gap-6 bg-white border border-[#DADCE0] shadow-sm rounded-2xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#202124] flex items-center gap-2">
            <Leaf className="text-[#137333]" size={20} />
            FIFA Green Stadium Sustainability Tracker
          </h3>
          <p className="text-xs text-[#5F6368]">Real-time resource footprint & carbon mitigation telemetry</p>
        </div>
        <button
          onClick={fetchRecommendations}
          disabled={loading}
          className="flex items-center gap-1 text-xs bg-[#E6F4EA] hover:bg-[#CEEAD6] text-[#137333] px-3 py-1.5 rounded-lg border border-transparent transition-all font-semibold disabled:opacity-50"
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Recalculate AI Tips
        </button>
      </div>

      {/* FOOTPRINT telemetry grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Electricity Gauge */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 border border-[#DADCE0] flex items-start gap-4">
          <div className="p-3 rounded-lg bg-[#FEF7E0] text-[#B06000]">
            <Zap size={20} />
          </div>
          <div className="flex-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#5F6368]">Electricity Demand</span>
            <div className="text-lg font-bold text-[#202124] mt-0.5">{sensors.resourceUsage.electricityKW.toLocaleString()} kW</div>
            <div className="w-full bg-[#E8EAED] h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#F9AB00] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (sensors.resourceUsage.electricityKW / 40000) * 100)}%` }}
              ></div>
            </div>
            <span className="text-[10px] text-[#5F6368] mt-1 block">Peak Grid Limit: 40,000 kW</span>
          </div>
        </div>

        {/* Water Flow */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 border border-[#DADCE0] flex items-start gap-4">
          <div className="p-3 rounded-lg bg-[#E8F0FE] text-[#1A73E8]">
            <Droplets size={20} />
          </div>
          <div className="flex-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#5F6368]">Water Consumption</span>
            <div className="text-lg font-bold text-[#202124] mt-0.5">{sensors.resourceUsage.waterLitersPerMin.toLocaleString()} L/min</div>
            <div className="w-full bg-[#E8EAED] h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#1A73E8] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (sensors.resourceUsage.waterLitersPerMin / 2500) * 100)}%` }}
              ></div>
            </div>
            <span className="text-[10px] text-[#5F6368] mt-1 block">Max Rain-Harvester: 2,500 L/min</span>
          </div>
        </div>

        {/* Waste Tons */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 border border-[#DADCE0] flex items-start gap-4">
          <div className="p-3 rounded-lg bg-[#E6F4EA] text-[#137333]">
            <Trash size={20} />
          </div>
          <div className="flex-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#5F6368]">Waste Accumulated</span>
            <div className="text-lg font-bold text-[#202124] mt-0.5">{sensors.resourceUsage.wasteTons.toFixed(1)} Tons</div>
            <div className="w-full bg-[#E8EAED] h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#137333] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (sensors.resourceUsage.wasteTons / 15) * 100)}%` }}
              ></div>
            </div>
            <span className="text-[10px] text-[#5F6368] mt-1 block">74% Recycle-Sorted Rate</span>
          </div>
        </div>

        {/* Carbon Footprint */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 border border-[#DADCE0] flex items-start gap-4">
          <div className="p-3 rounded-lg bg-[#E4F7FB] text-[#007B83]">
            <Globe size={20} />
          </div>
          <div className="flex-1">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-[#5F6368]">Carbon Footprint</span>
            <div className="text-lg font-bold text-[#202124] mt-0.5">{sensors.resourceUsage.carbonKG.toLocaleString()} kg CO₂e</div>
            <div className="w-full bg-[#E8EAED] h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-[#007B83] h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, (sensors.resourceUsage.carbonKG / 2000) * 100)}%` }}
              ></div>
            </div>
            <span className="text-[10px] text-[#5F6368] mt-1 block">Global Target limit: 2,000 kg</span>
          </div>
        </div>
      </div>

      {/* AI Recommendations Box */}
      <div className="mt-2 bg-[#E6F4EA]/30 rounded-xl border border-[#CEEAD6] p-5">
        <h4 className="text-sm font-bold text-[#137333] flex items-center gap-2 mb-3">
          <Sparkles size={16} className="animate-pulse" />
          Gemini Operations Sustainability Analysis
        </h4>

        {loading ? (
          <div className="space-y-3">
            <div className="h-6 bg-gray-200 rounded animate-pulse w-2/3"></div>
            <div className="h-16 bg-gray-100 rounded animate-pulse w-full"></div>
            <div className="h-16 bg-gray-100 rounded animate-pulse w-full"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="bg-white rounded-lg p-4 border border-[#CEEAD6] shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-xs font-semibold text-[#137333] mb-1 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#137333]"></span>
                    {rec.title}
                  </div>
                  <p className="text-xs text-[#3C4043] leading-relaxed mt-1.5">{rec.recommendation}</p>
                </div>
                <div className="mt-3 pt-3 border-t border-[#E8EAED] flex items-center justify-between text-[11px]">
                  <span className="text-[#5F6368]">Est. Impact:</span>
                  <span className="text-[#137333] font-mono font-medium">{rec.potentialSavings}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
