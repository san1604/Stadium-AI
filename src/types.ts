export type Role = "fan" | "volunteer" | "security" | "medical" | "operations" | "admin";

export interface Incident {
  id: string;
  type: string;
  description: string;
  location: string;
  reporterRole: string;
  timestamp: string;
  status: "pending" | "dispatched" | "resolved" | "dismissed";
  severity: "low" | "medium" | "high" | "critical";
  assignedDepartment: string;
  summary: string;
  recommendedResponse: string;
  fanResponse: string;
}

export interface MatchCenter {
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  minute: number;
  live: boolean;
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  xg: { home: number; away: number };
  timeline: Array<{ minute: number; type: string; detail: string; team: "home" | "away" | "neutral" }>;
  playerHighlight: { name: string; team: string; cardUrl: string; stat: string };
}

export interface IotSensors {
  crowdDensity: { GateA: number; GateB: number; GateC: number; GateD: number };
  queueLengths: { Restrooms: number; Concessions: number; SecurityA: number; SecurityB: number };
  resourceUsage: { waterLitersPerMin: number; electricityKW: number; carbonKG: number; wasteTons: number };
  riskScore: number;
  activeAlertsCount: number;
}

export interface EmergencyMode {
  active: boolean;
  lockedZones: string[];
  announcements: string[];
}

export interface StadiumState {
  incidents: Incident[];
  state: {
    emergencyMode: EmergencyMode;
    matchCenter: MatchCenter;
    iotSensors: IotSensors;
  };
}

export interface SustainabilityRecommendation {
  title: string;
  recommendation: string;
  potentialSavings: string;
}

export interface RagMatch {
  answer: string;
  matchedSource: string;
  relevanceScore: number;
}
