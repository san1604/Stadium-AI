import React from "react";
import { Bell, ShieldAlert, Sparkles, Check, Trash2 } from "lucide-react";

interface Alert {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "info" | "success" | "warning" | "error";
}

interface NotificationCenterProps {
  alerts: Alert[];
  onClear: (id: string) => void;
  onClearAll: () => void;
}

export default function NotificationCenter({ alerts, onClear, onClearAll }: NotificationCenterProps) {
  return (
    <div id="notification-center-pane" className="flex flex-col bg-white border border-[#DADCE0] shadow-sm rounded-2xl p-6 gap-4 h-full">
      <div className="flex items-center justify-between border-b border-[#E8EAED] pb-3">
        <div className="flex items-center gap-2">
          <Bell className="text-[#E37400]" size={18} />
          <h3 className="text-base font-bold text-[#202124]">Live AI Notification Hub</h3>
        </div>
        {alerts.length > 0 && (
          <button
            onClick={onClearAll}
            className="text-xs font-mono font-medium text-[#5F6368] hover:text-[#1A73E8] flex items-center gap-1 transition-colors"
          >
            <Trash2 size={12} /> Clear All
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 max-h-[300px] pr-1">
        {alerts.map((alt) => (
          <div
            key={alt.id}
            className={`p-3 rounded-xl border flex gap-3 text-xs justify-between transition-all ${
              alt.type === "error"
                ? "bg-[#FCE8E6] border-[#FAD2CF] text-[#C5221F]"
                : alt.type === "warning"
                ? "bg-[#FEF7E0] border-[#FEEFC3] text-[#B06000]"
                : alt.type === "success"
                ? "bg-[#E6F4EA] border-[#CEEAD6] text-[#137333]"
                : "bg-[#F8F9FA] border-[#DADCE0] text-[#3C4043]"
            }`}
          >
            <div className="flex-1">
              <div className="font-bold flex items-center gap-1.5 text-[#202124]">
                {alt.type === "error" && <ShieldAlert size={12} className="text-[#D93025] animate-pulse" />}
                {alt.type === "warning" && <ShieldAlert size={12} className="text-[#E37400]" />}
                {alt.title}
              </div>
              <p className="mt-1 text-[#3C4043] leading-relaxed">{alt.message}</p>
              <span className="text-[10px] text-[#5F6368] font-mono mt-2 block">{alt.time}</span>
            </div>
            <button
              onClick={() => onClear(alt.id)}
              className="text-[#5F6368] hover:text-[#1A73E8] h-fit p-1 transition-colors"
            >
              <Check size={14} />
            </button>
          </div>
        ))}

        {alerts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
            <Bell size={24} className="text-[#BDC1C6]" />
            <p className="text-xs text-[#5F6368]">No active alerts or stadium broadcasts.</p>
          </div>
        )}
      </div>
    </div>
  );
}
export type { Alert };
