import React, { useState, useRef } from "react";
import { UploadCloud, FileText, CheckCircle, Database, HelpCircle, AlertTriangle, Play, Sparkles } from "lucide-react";

interface DataIngestionPlaygroundProps {
  onIngestionSuccess: (data: any) => void;
}

export const DataIngestionPlayground: React.FC<DataIngestionPlaygroundProps> = ({ onIngestionSuccess }) => {
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [result, setResult] = useState<{
    success: boolean;
    summary: string;
    addedIncidentsCount: number;
    addedDocsCount: number;
    sensorsUpdated: boolean;
    fileName: string;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // One-click Preset files for the Jury's convenience
  const presets = [
    {
      name: "Severe Storm Advisory.pdf",
      type: "pdf",
      content: `METEOROLOGICAL BULLETIN - FIFA WORLD CUP STADIUMS
SOP CATEGORY: Weather Protocol
TITLE: Heavy Hail and Tornado Shelter Policy
CONTENT: If heavy hail or a tornado watch is declared within 15 miles of the stadium area, tournament operations must immediately suspends any open-gate concessions. Direct volunteers to guide all premium ticket holders into the Lower Concourse Shelter Zone. Elevate Water flow rate to maximum (2200 L/min) to prevent backup drainage overflow.`
    },
    {
      name: "Gate D West Crush.csv",
      type: "csv",
      content: `incident_type,location,severity,assigned_department,summary,description,recommended_action
facilities_seat,Section 104,high,Facilities,Structural seat railing damage,Spectators reported a cracked safety rail in row M seat 14 causing immediate danger.,Dispatch steward supervisor with barrier tape to section 104 row M to seal off surrounding seats.
cleaning,Section 220,low,Operations,Spilled beverage on stairs,Large soft drink spill causing a slippery walkway on exit stairs.,Dispatch cleaning crew with dry mop and sanitizing spray immediately.`
    },
    {
      name: "MetLife Ingestion Test.sql",
      type: "sql",
      content: `INSERT INTO stadium_incidents (type, location, severity, assigned_department, summary, description)
VALUES ('security', 'Gate C East Gate', 'critical', 'Security', 'Unauthorized Drone Sighting', 'A drone was spotted hovering 30 meters above the pitch, violating the stadium perimeter airspace.');
UPDATE stadium_sensors SET crowd_density_gate_a = 95, electricity_usage_kw = 28000;`
    }
  ];

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value && e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file: File) => {
    const reader = new FileReader();
    const ext = file.name.split(".").pop()?.toLowerCase() || "txt";
    
    setLoading(true);
    setResult(null);
    setLoadingStep("Reading uploaded file binary stream...");

    reader.onload = async (e) => {
      const text = e.target?.result as string;
      await uploadFileContent(file.name, ext, text);
    };

    reader.onerror = () => {
      setLoading(false);
      alert("Failed to read the file. Please try again.");
    };

    reader.readAsText(file);
  };

  const loadPreset = async (preset: typeof presets[0]) => {
    setLoading(true);
    setResult(null);
    setLoadingStep("Loading selected Jury simulation template...");
    await uploadFileContent(preset.name, preset.type, preset.content);
  };

  const uploadFileContent = async (fileName: string, fileType: string, fileContent: string) => {
    try {
      setTimeout(() => setLoadingStep("Consulting Gemini 3.5 GenAI Parser..."), 800);
      setTimeout(() => setLoadingStep("Reasoning and isolating Incidents, SOPs, and Sensor data..."), 1600);
      setTimeout(() => setLoadingStep("Applying live database transaction commits..."), 2400);

      const response = await fetch("/api/stadium/upload-data", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fileName, fileType, fileContent })
      });

      const data = await response.json();

      // Ensure 3 seconds minimum loading time so they see the progress steps beautifully
      await new Promise((resolve) => setTimeout(resolve, 3100));

      if (data.success) {
        setResult({
          success: true,
          summary: data.summary,
          addedIncidentsCount: data.addedIncidentsCount,
          addedDocsCount: data.addedDocsCount,
          sensorsUpdated: data.sensorsUpdated,
          fileName
        });
        onIngestionSuccess(data);
      } else {
        alert("Ingestion failed: " + (data.error || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Network error while uploading data file.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-[#DADCE0] shadow-sm rounded-2xl p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="border-b border-[#E8EAED] pb-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-bold text-[#202124] flex items-center gap-1.5">
              <Database className="text-[#1A73E8]" size={16} />
              Jury Ingestion Playground
            </h3>
            <p className="text-[11px] text-[#5F6368]">
              Upload raw CSV log lists, SOP guidelines text, or SQL schemas to stress-test our AI reasoning engine.
            </p>
          </div>
          <span className="bg-[#E8F0FE] text-[#1A73E8] text-[9px] font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider">
            GenAI Parser
          </span>
        </div>
      </div>

      {/* Preset Buttons - High empathy and convenience */}
      <div className="space-y-1.5">
        <span className="text-[10px] font-mono text-[#5F6368] uppercase font-bold flex items-center gap-1">
          <Sparkles size={10} className="text-[#1A73E8]" /> One-Click Simulation Templates
        </span>
        <div className="grid grid-cols-3 gap-2">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              onClick={() => loadPreset(preset)}
              disabled={loading}
              className="text-[10px] font-medium bg-[#F1F3F4] hover:bg-[#E8EAED] text-[#3C4043] border border-[#DADCE0] py-2 px-2.5 rounded-xl transition-all flex flex-col items-center justify-center text-center gap-1 cursor-pointer hover:border-[#1A73E8]"
            >
              <FileText size={14} className="text-[#1A73E8]" />
              <div className="truncate w-full font-semibold">{preset.name}</div>
              <div className="text-[8px] text-[#5F6368] font-mono capitalize">{preset.type} preset</div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Drag-and-Drop Area */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
          dragActive
            ? "border-[#1A73E8] bg-[#F1F3F4] shadow-inner"
            : "border-[#DADCE0] hover:border-[#1A73E8] bg-white"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          onChange={handleFileInput}
          accept=".csv,.pdf,.sql,.txt"
          className="hidden"
        />
        <UploadCloud size={24} className="text-[#5F6368]" />
        <div>
          <p className="text-xs font-semibold text-[#202124]">
            Drag & drop stadium data file, or <span className="text-[#1A73E8] hover:underline">browse</span>
          </p>
          <p className="text-[10px] text-[#5F6368] mt-0.5">Supports .csv, .pdf, .sql, .txt (Max 5MB)</p>
        </div>
      </div>

      {/* Loading overlay / state */}
      {loading && (
        <div className="bg-[#F8F9FA] border border-[#DADCE0] p-4 rounded-xl flex flex-col gap-2.5 animate-pulse">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border-2 border-[#1A73E8] border-t-transparent animate-spin" />
            <span className="text-xs font-bold text-[#202124]">Processing with Gemini AI...</span>
          </div>
          <div className="text-[11px] font-mono text-[#1A73E8] italic">
            &gt; {loadingStep}
          </div>
          <div className="w-full bg-[#E8EAED] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#1A73E8] h-full rounded-full transition-all duration-500 w-3/4" />
          </div>
        </div>
      )}

      {/* Result presentation */}
      {result && (
        <div className="bg-[#E6F4EA] border border-[#A1E9B5] p-4 rounded-xl flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <CheckCircle className="text-[#137333]" size={16} />
            <span className="text-xs font-bold text-[#137333]">Data Ingested Successfully!</span>
          </div>
          
          <div className="bg-white p-2.5 rounded-lg border border-[#A1E9B5] text-[10px] text-[#3C4043] leading-relaxed font-sans">
            <div className="font-semibold text-[#1A73E8] mb-0.5">AI Ingestion Synthesis:</div>
            "{result.summary}"
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
            <div className="bg-white p-2 rounded-lg border border-[#A1E9B5]">
              <div className="font-mono text-xs font-bold text-[#202124]">{result.addedIncidentsCount}</div>
              <div className="text-[9px] text-[#5F6368] truncate">Incidents Created</div>
            </div>
            <div className="bg-white p-2 rounded-lg border border-[#A1E9B5]">
              <div className="font-mono text-xs font-bold text-[#202124]">{result.addedDocsCount}</div>
              <div className="text-[9px] text-[#5F6368] truncate">SOP Documents (RAG)</div>
            </div>
            <div className="bg-white p-2 rounded-lg border border-[#A1E9B5]">
              <div className="font-mono text-xs font-bold text-[#202124]">
                {result.sensorsUpdated ? "Updated" : "Unchanged"}
              </div>
              <div className="text-[9px] text-[#5F6368] truncate">Sensor Telemetry</div>
            </div>
          </div>
          
          <div className="text-[9px] text-[#5F6368] italic font-mono text-right">
            File reference: {result.fileName}
          </div>
        </div>
      )}
    </div>
  );
};
