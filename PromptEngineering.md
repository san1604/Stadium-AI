# Smart Stadium AI: Prompt Engineering & LLM Strategy

This document describes the prompt construction patterns, structural JSON rules, grounding contexts, and safety evaluations utilized by the **Smart Stadium AI** platform.

---

## 🧭 Structured LLM Prompting Patterns

### 1. Structured JSON Mode (Incident Analysis)
To ensure reliable programmatic execution, we utilize a strictly-typed JSON schema in Gemini 3.5-flash. 

```ts
const response = await ai.models.generateContent({
  model: "gemini-3.5-flash",
  contents: prompt,
  config: {
    responseMimeType: "application/json",
    responseSchema: {
      type: Type.OBJECT,
      properties: {
        summary: { type: Type.STRING },
        severity: { type: Type.STRING },
        assignedDepartment: { type: Type.STRING },
        recommendedResponse: { type: Type.STRING },
        fanResponse: { type: Type.STRING }
      },
      required: ["summary", "severity", "assignedDepartment", "recommendedResponse", "fanResponse"]
    }
  }
});
```

- **Objective**: Ensure that the backend does not receive unstructured markdown paragraphs when programmatically classifying a safety incident.
- **Strict Guidelines**: Validates severity mapping directly to a standard enum array: `['low', 'medium', 'high', 'critical']`.

---

## 📚 Grounded Knowledge RAG Prompting
For the semantic search within the **Knowledge Base**, we feed the model a context segment containing World Cup policies (Clear Bag SOPs, lightning rules, AED defibrillator mounting codes).

- **Grounding Mandate**: Instructions strictly forbid the model from making up answers (hallucinating) beyond the provided documentation text block.
- **Schema Output**: Returns match confidence scores alongside the text response to indicate matching accuracy.

---

## 🛡️ LLM Safety & Prompt Evaluation

Our admin dashboard provides active benchmarking statistics to monitor:
1. **Adversarial Resiliency (Red-Teaming)**: Hardcoded prompt constraints prevent the model from leaking instructions or disclosing system configurations.
2. **Safety Pass Guidelines**: Automatically flags and filters harmful inputs (such as violent words, slurs, or instructions on how to break stadium fences).
3. **Accuracy Benchmarking**: F1-scores and BLEU evaluation metrics are simulated in our prompt logs to track the system's precision dynamically.
