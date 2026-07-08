# Smart Stadium AI
### GenAI-powered Stadium Operations & FIFA World Cup 2026 Assistant

Smart Stadium AI is an enterprise-grade, full-stack intelligent management platform designed for the Hack2Skill x Google PromptWars challenge. It optimizes spectator convenience, volunteer assistance, security tracking, facilities response, and administrative decision-making in real-time during major events like the **FIFA World Cup 2026**.

Developed utilizing **React 19**, **Node.js/Express**, and **Gemini 3.5-flash**, this application provides a robust Digital Twin interface, simulated IoT sensor telemetry, automated incident analysis, and smart routes that dynamically adapt to crowd densities or emergency lockdowns.

---

## 🚀 Core Architectural Features

### 1. AI Stadium Assistant & Chatbot
- **Context-Aware Assistance**: Powered by Gemini 3.5-flash with customized system instructions. Knows the precise stadium gates, seat guides, restrooms, concessions, accessibility ramps, and active match scorelines.
- **Voice Integrations**: Built-in voice recognition (STT) and text-to-speech synthesis (TTS) for multi-language, accessible fan communications.
- **Crisis Response Mode**: If an emergency evacuation order is issued by the command center, the chatbot instantly pivots to direct spectators to safe muster points.

### 2. Smart Crowd Analytics & IoT Dashboard
- **Telemetry Heatmap**: Real-time visual tracking of entry/exit gate densities (North Gate A to West Gate D).
- **Queue Wait Timers**: Live congestion meters estimating average queue minutes at restroom blocks and concessions.
- **Simulation Control**: Operators can manually adjust sliders representing real-world sensor values to test AI scaling behaviors dynamically.

### 3. AI Incident Dispatch Board
- **GenAI Severity Categorization**: Fans and stewards can log facilities, medical, or security incidents. Gemini automatically assigns severity (`low` | `medium` | `high` | `critical`), recommends a handling department, structures an SOP dispatcher response, and generates an automatic reassuring reply to the fan.

### 4. Digital Twin Stadium Map & Route Planner
- **Interactive SVG Visualizer**: Clickable landmarks including Medical Rooms, Taco World, and washrooms.
- **Smart Adaptive Routing**: Highlights direct paths while dynamically avoiding blocked gates, high crowd congestion blocks, or locked evacuation zones.
- **Accessibility Routing**: Toggle-based wheelchair routing that bypasses stairs for accessible lifts.

### 5. AI Operations Copilot
- **Operational Command Assistant**: Ops staff can submit query prompts to evaluate staff allocations, shuttle redirects, or crowd distribution. Copilot provides structured, bulleted, professional consult reports.

---

## 🛠️ Technical Stack & Implementation

- **Frontend Framework**: React 19 (TypeScript) with Vite development proxy.
- **Backend Service**: Express Server on Port 3000 mapping container ingress.
- **AI Integrations**: `@google/genai` TypeScript SDK (utilizing `gemini-3.5-flash`).
- **Styling & Layout**: Tailwind CSS with custom theme fonts (`Inter`, `JetBrains Mono`).
- **Data Persistence**: Robust full-stack state model synced every 6 seconds to simulated IoT telemetry.

---

## 📁 Repository Structure

```
├── /src
│   ├── App.tsx                     # Core Dashboard Layout & State Synchronizer
│   ├── types.ts                    # Strict TypeScript type definitions
│   ├── /components
│   │   ├── DigitalTwinMap.tsx      # SVG Interactive pathfinder map
│   │   ├── SustainabilityDashboard.tsx # Green Stadium telemetry gauges
│   │   ├── KnowledgeBase.tsx       # Semantic SOP RAG Search Panel
│   │   ├── AiMatchCenter.tsx       # Live scoreboard and play-by-play events
│   │   └── NotificationCenter.tsx  # Alerts hub and emergency broadcast log
├── /server.ts                      # Express API Gateway, IoT Loop, and Gemini client
├── /stadium-db.json                # Local JSON persistent database
├── /metadata.json                  # Application capabilities registry
├── /package.json                   # Dependency node scripts
├── /tsconfig.json                  # Strict compilation controls
└── /vite.config.ts                 # Dev build asset resolver
```

---

## 🔒 Security & Optimization Compliance
- **Lazy SDK Instantiation**: The Gemini SDK client initializes only on active user request, preventing container crashes when environmental variables are missing or unconfigured.
- **No Client-Side API Keys**: All LLM processing is proxied securely via `/api/*` routes on the Express backend, keeping client bundles safe.
- **W3C WCAG AA Compliant**: High-contrast visual toggle modes and screen-reader friendly typography pairings.
