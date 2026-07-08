# Smart Stadium AI: API Reference

This document covers the REST API endpoints exposed by the **Smart Stadium AI** backend server.

---

## 🟢 1. Health & Live Telemetry

### `GET /api/health`
- **Description**: Returns server status and current timestamp.
- **Response**:
```json
{
  "status": "healthy",
  "timestamp": "2026-07-07T21:25:30.000Z"
}
```

### `GET /api/stadium/state`
- **Description**: Retrieves current synchronized stadium metrics, live match timelines, and reported safety incidents.
- **Response Schema**:
```json
{
  "incidents": [],
  "state": {
    "emergencyMode": {
      "active": false,
      "lockedZones": [],
      "announcements": []
    },
    "matchCenter": {
      "homeTeam": "USA",
      "awayTeam": "Mexico",
      "homeScore": 2,
      "awayScore": 1,
      "minute": 74,
      "live": true
    },
    "iotSensors": {
      "crowdDensity": { "GateA": 85, "GateB": 42, "GateC": 60, "GateD": 90 },
      "queueLengths": { "Restrooms": 12, "Concessions": 18 },
      "resourceUsage": { "electricityKW": 24500, "waterLitersPerMin": 1450 }
    }
  }
}
```

---

## 🚨 2. Incident & Crisis Control

### `POST /api/incidents`
- **Description**: Logs a new safety, facilities, or medical incident. If a Gemini API key is configured, the server uses LLM-structured analysis to automatically classify severity and generate response guidelines.
- **Payload**:
```json
{
  "type": "medical",
  "location": "Section 114 Row H",
  "description": "A fan collapsed due to high humidity",
  "reporterRole": "fan"
}
```
- **Response**:
```json
{
  "id": "inc-1783921839",
  "type": "medical",
  "location": "Section 114 Row H",
  "status": "pending",
  "severity": "high",
  "assignedDepartment": "Medical",
  "summary": "Spectator experiencing humidity heat exhaustion",
  "recommendedResponse": "Dispatch first-responders from Station 1 with ice packs and wheelchair.",
  "fanResponse": "Our medical response team has been dispatched to your location."
}
```

### `POST /api/emergency/toggle`
- **Description**: Instantly triggers stadium-wide emergency mode, locking down specific sectors and broadcasting multilingual evacuation announcements.
- **Payload**:
```json
{
  "active": true
}
```

---

## 🤖 3. GenAI Chat & Decision Advisors

### `POST /api/gemini/chat`
- **Description**: Inquires with the Gemini Chatbot regarding concessions, wheelchair-accessible exits, restrooms, or parking guidance.
- **Payload**:
```json
{
  "message": "Where is the nearest place to buy food near Section 114?"
}
```

### `POST /api/copilot/ask`
- **Description**: Generates bulleted operational and tactical advice for stadium commanders based on real-time crowd metrics and pending alerts.
- **Payload**:
```json
{
  "question": "Gate D wait times are 25 minutes. How should I distribute resources?"
}
```
