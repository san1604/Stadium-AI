# Smart Stadium AI: System Architecture

This document describes the full-stack architecture of **Smart Stadium AI**, a GenAI-powered operations and spectator management system designed for the **FIFA World Cup 2026**.

---

## 🏗️ Architectural Overview

The application utilizes a **Full-Stack (Vite + Express)** single-host architecture. All communication is routed securely through a local reverse proxy onto Port 3000.

```
                           +----------------------------------------+
                           |           SPECTATOR / STAFF            |
                           |                Browser                 |
                           +-------------------+--------------------+
                                               |
                                    HTTP / REST / Static
                                               v
                           +-------------------+--------------------+
                           |             VITE MIDDLEWARE            |
                           |       (Express Asset Serve Layer)      |
                           +-------------------+--------------------+
                                               |
                                     JSON Payload Routes
                                               v
                           +-------------------+--------------------+
                           |             EXPRESS SERVER             |
                           |              (server.ts)               |
                           +--------+----------------------+--------+
                                    |                      |
                                    v                      v
                       +------------+-----------+    +-----+----------------+
                       |      GEMINI 3.5 API    |    |  LOCAL JSON DATABASE |
                       |    (Google GenAI SDK)  |    |  (stadium-db.json)   |
                       +------------------------+    +----------------------+
```

---

## 🗃️ Key Architectural Modules

### 1. Unified State Engine & IoT Simulation
- **Server-Authoritative States**: High-precision telemetry is computed inside a 15-second simulation background loop on the server.
- **Durable Local Persistence**: State parameters and incident logs are persisted inside a robust local `/stadium-db.json` database. If the database file is missing or corrupted, the system reconstructs a clean structured default instantly.
- **Client Synchronization**: The React client pulls state updates every 6 seconds to trigger dynamic component recalculations.

### 2. Digital Twin Pathfinder Module
- **SVG Vector Stage**: Custom mathematical representation of the stadium. It maps 4 gates, 6 major sections, 2 medical clinics, and several restrooms onto 2D coordinate blocks.
- **Reactive Navigation**: Implements an interactive Dijkstra-like routing path overlay that draws Bezier curves between starting and ending nodes.
- **SOP Override Rules**: If emergency evacuation mode is toggled, the routing curves automatically reroute around blocked gates or affected zones.

### 3. GenAI Structured Dispatch Core
- **Structured JSON Mode**: Uses `responseSchema` validation in Gemini 3.5-flash to guarantee consistent JSON key/value structure for incident analysis.
- **Heuristic Error Fail-safes**: If the user's Gemini API key is missing, or if the API exceeds rate limits, the server falls back onto a high-performance regex-based semantic matcher. This ensures 100% service availability with no crashes.
