import React from "react";
import { Target, TrendingUp, Compass, Award, Tv, Sparkles, ChevronRight } from "lucide-react";
import { MatchCenter } from "../types";

interface AiMatchCenterProps {
  match: MatchCenter;
}

export default function AiMatchCenter({ match }: AiMatchCenterProps) {
  return (
    <div id="match-center-dashboard" className="flex flex-col bg-white border border-[#DADCE0] shadow-sm rounded-2xl p-6 gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-[#202124] flex items-center gap-2">
            <Tv className="text-[#D93025] animate-pulse" size={20} />
            FIFA World Cup 2026 Match Center
          </h3>
          <p className="text-xs text-[#5F6368]">Live analytics, Expected Goals (xG) & AI-generated commentary</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#D93025] animate-ping"></span>
          <span className="text-xs font-mono font-bold text-[#D93025] uppercase tracking-widest">Live • Minute {match.minute}'</span>
        </div>
      </div>

      {/* MATCH SCOREBOARD CARD */}
      <div className="bg-[#F8F9FA] rounded-xl border border-[#DADCE0] p-5 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Subtle decorative stadium stripes */}
        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-red-500 via-gray-300 to-green-500 opacity-60" />

        <div className="flex items-center justify-center gap-8 w-full">
          {/* USA */}
          <div className="flex flex-col items-center gap-2 flex-1 text-right">
            <div className="w-12 h-12 rounded-full bg-[#E8F0FE] border-2 border-[#1A73E8] flex items-center justify-center text-[#1A73E8] text-lg font-bold font-mono">
              USA
            </div>
            <span className="text-sm font-bold text-[#202124]">United States</span>
          </div>

          {/* SCORE */}
          <div className="flex flex-col items-center gap-1">
            <div className="text-3xl font-extrabold text-[#202124] tracking-wider font-mono bg-white px-4 py-1.5 rounded-lg border border-[#DADCE0] shadow-sm">
              {match.homeScore} : {match.awayScore}
            </div>
            <span className="text-[10px] bg-[#E8EAED] px-2 py-0.5 rounded text-[#5F6368] font-mono mt-1">FIFA Group Stage</span>
          </div>

          {/* Mexico */}
          <div className="flex flex-col items-center gap-2 flex-1 text-left">
            <div className="w-12 h-12 rounded-full bg-[#E6F4EA] border-2 border-[#137333] flex items-center justify-center text-[#137333] text-lg font-bold font-mono">
              MEX
            </div>
            <span className="text-sm font-bold text-[#202124]">Mexico</span>
          </div>
        </div>
      </div>

      {/* STATS MATRIX */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Real-time stats sliders */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 border border-[#DADCE0] flex flex-col gap-4">
          <h4 className="text-xs uppercase tracking-wider text-[#5F6368] font-bold font-mono border-b border-[#E8EAED] pb-2">Match Statistics</h4>

          {/* Possession */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#3C4043]">
              <span>Possession</span>
              <span className="font-mono">{match.possession.home}% vs {match.possession.away}%</span>
            </div>
            <div className="flex h-2 rounded-full overflow-hidden bg-[#E8EAED]">
              <div className="bg-[#1A73E8] h-full transition-all" style={{ width: `${match.possession.home}%` }}></div>
              <div className="bg-[#188038] h-full transition-all" style={{ width: `${match.possession.away}%` }}></div>
            </div>
          </div>

          {/* Expected Goals (xG) */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#3C4043]">
              <span>Expected Goals (xG)</span>
              <span className="font-mono">{match.xg.home.toFixed(2)} vs {match.xg.away.toFixed(2)}</span>
            </div>
            <div className="flex h-2 rounded-full overflow-hidden bg-[#E8EAED]">
              <div className="bg-[#4285F4] h-full transition-all" style={{ width: `${(match.xg.home / (match.xg.home + match.xg.away)) * 100}%` }}></div>
              <div className="bg-[#34A853] h-full transition-all" style={{ width: `${(match.xg.away / (match.xg.home + match.xg.away)) * 100}%` }}></div>
            </div>
          </div>

          {/* Shots */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#3C4043]">
              <span>Shots on Target</span>
              <span className="font-mono">{match.shots.home} vs {match.shots.away}</span>
            </div>
            <div className="flex h-2 rounded-full overflow-hidden bg-[#E8EAED]">
              <div className="bg-[#1A73E8] h-full transition-all" style={{ width: `${(match.shots.home / (match.shots.home + match.shots.away)) * 100}%` }}></div>
              <div className="bg-[#188038] h-full transition-all" style={{ width: `${(match.shots.away / (match.shots.home + match.shots.away)) * 100}%` }}></div>
            </div>
          </div>
        </div>

        {/* AI Player Highlight Card */}
        <div className="bg-[#F8F9FA] rounded-xl p-4 border border-[#DADCE0] flex gap-4">
          <div className="w-24 h-full rounded-lg overflow-hidden border border-[#DADCE0] relative bg-[#E8EAED] shrink-0">
            <img
              src={match.playerHighlight.cardUrl}
              alt={match.playerHighlight.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
            <span className="absolute bottom-1.5 left-1.5 text-[9px] bg-[#1A73E8] text-white font-mono px-1 py-0.5 rounded">
              {match.playerHighlight.team}
            </span>
          </div>
          <div className="flex flex-col justify-between py-1">
            <div>
              <span className="text-[9px] text-[#1A73E8] uppercase tracking-widest font-bold flex items-center gap-1 font-mono">
                <Award size={10} /> Player of the Match Index
              </span>
              <h4 className="text-sm font-bold text-[#202124] mt-1">{match.playerHighlight.name}</h4>
              <p className="text-xs text-[#5F6368] mt-1">{match.playerHighlight.stat}</p>
            </div>
            <div className="text-[10px] text-[#5F6368] flex items-center gap-1 mt-2">
              <Sparkles size={12} className="text-[#1A73E8] animate-pulse" />
              AI Rating: 8.8 Match Rating
            </div>
          </div>
        </div>
      </div>

      {/* COMMENTARY & TIMELINE TIMELINE */}
      <div className="bg-[#F8F9FA] rounded-xl border border-[#DADCE0] p-4">
        <h4 className="text-xs uppercase tracking-wider text-[#5F6368] font-bold font-mono border-b border-[#E8EAED] pb-2 mb-3">Live Play-by-Play Commentary</h4>
        <div className="space-y-3 max-h-[180px] overflow-y-auto pr-1">
          {match.timeline.slice().reverse().map((evt, idx) => (
            <div key={idx} className="flex gap-3 text-xs leading-relaxed border-b border-[#E8EAED]/80 pb-2 last:border-0 last:pb-0">
              <span className="font-mono text-[#1A73E8] font-bold shrink-0">{evt.minute}'</span>
              <div className="flex-1 text-[#3C4043]">
                <span className={`font-semibold mr-1.5 ${evt.team === "home" ? "text-[#1A73E8]" : evt.team === "away" ? "text-[#188038]" : "text-[#5F6368]"}`}>
                  {evt.type === "goal" ? "⚽ GOAL!" : evt.type === "yellow" ? "🟨 Card" : "🔄 Substitution"}
                </span>
                {evt.detail}
              </div>
            </div>
          ))}
          {match.timeline.length === 0 && (
            <div className="text-[#5F6368] italic text-center py-4">Match has commenced. Awaiting key events...</div>
          )}
        </div>
      </div>
    </div>
  );
}
