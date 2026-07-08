import React, { useState } from "react";
import { Search, BookOpen, CheckCircle, Sparkles, AlertCircle } from "lucide-react";
import { RagMatch } from "../types";

export default function KnowledgeBase() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<RagMatch | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setQuery(searchQuery);
    try {
      const res = await fetch("/api/knowledge-base/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      if (res.ok) {
        const data = await res.json();
        setResult(data);
      }
    } catch (err) {
      console.error("Knowledge base search failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const preSets = [
    { label: "👜 Clear Bag Policy", q: "What is the clear bag policy for FIFA World Cup 2026?" },
    { label: "⚡ Lightning Protocols", q: "What is the severe weather and lightning protocol?" },
    { label: "❤️ Cardiac AED Locations", q: "Where can we locate an AED in a cardiac medical emergency?" },
    { label: "🧑‍✈️ Evacuation steward guide", q: "What is the evacuation guide protocol for stewards?" },
  ];

  return (
    <div id="knowledge-base" className="flex flex-col bg-white border border-[#DADCE0] shadow-sm rounded-2xl p-6 gap-6">
      <div>
        <h3 className="text-lg font-bold text-[#202124] flex items-center gap-2">
          <BookOpen className="text-[#1A73E8]" size={20} />
          FIFA Security & Policy AI Knowledge Base (RAG)
        </h3>
        <p className="text-xs text-[#5F6368]">Query emergency SOPs, FIFA match rules, and spectator policies</p>
      </div>

      {/* SEARCH BOX */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3.5 text-[#5F6368]" size={16} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch(query);
            }}
            placeholder="Type your operational question (e.g. clear bag policy, severe weather)..."
            className="w-full bg-white border border-[#DADCE0] rounded-xl py-2.5 pl-10 pr-4 text-[#202124] placeholder-[#5F6368] text-sm focus:outline-none focus:border-[#1A73E8] focus:ring-1 focus:ring-[#1A73E8] transition-all"
          />
        </div>
        <button
          onClick={() => handleSearch(query)}
          disabled={loading}
          className="bg-[#1A73E8] hover:bg-[#1557B0] text-white font-medium px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2 disabled:opacity-50"
        >
          {loading ? "Searching..." : "Query AI"}
        </button>
      </div>

      {/* QUICK PRESETS */}
      <div className="flex flex-col gap-2">
        <span className="text-[11px] font-mono text-[#5F6368] uppercase tracking-wider">Suggested Queries</span>
        <div className="flex flex-wrap gap-2">
          {preSets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => handleSearch(preset.q)}
              className="text-xs bg-[#F1F3F4] hover:bg-[#E8EAED] text-[#3C4043] px-3 py-2 rounded-lg border border-[#DADCE0] transition-all text-left"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* RESULT PANEL */}
      {result && (
        <div className="bg-[#F8F9FA] rounded-xl border border-[#DADCE0] p-5 mt-2 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-[#E8EAED] pb-3">
            <span className="text-xs text-[#1A73E8] flex items-center gap-1.5 font-semibold">
              <Sparkles size={14} className="animate-pulse" />
              Gemini Synthesized SOP Answer
            </span>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-[#5F6368]">Match Confidence:</span>
              <span className="text-xs bg-[#E8F0FE] text-[#1A73E8] px-2 py-0.5 rounded-full border border-[#ADCCF9] font-mono font-bold">
                {Math.round(result.relevanceScore * 100)}%
              </span>
            </div>
          </div>

          <div className="text-xs text-[#3C4043] leading-relaxed font-sans bg-white p-4 rounded-xl border border-[#DADCE0]">
            {result.answer}
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#5F6368]">
            <CheckCircle size={14} className="text-[#1A73E8]" />
            Matched Reference: <span className="font-semibold text-[#202124] font-mono">{result.matchedSource}</span>
          </div>
        </div>
      )}

      {loading && (
        <div className="bg-[#F8F9FA] rounded-xl border border-[#DADCE0] p-5 space-y-3 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-100 rounded w-full"></div>
          <div className="h-4 bg-gray-100 rounded w-5/6"></div>
        </div>
      )}
    </div>
  );
}
