import type { AIShowcaseItem, ArchitectureLayer } from "@/types";

export const aiShowcase: AIShowcaseItem[] = [
  {
    title: "Local LLM Document Extraction",
    description:
      "Mistral 7B Instruct running entirely on-premises to extract structured fields from healthcare documents — zero data ever leaves the private network.",
    icon: "BrainCircuit",
    tags: ["Mistral 7B", "On-device Inference", "HIPAA"],
  },
  {
    title: "OCR + Semantic Parsing Pipeline",
    description:
      "Scanned documents pass through OCR, then LLM-based semantic parsing turns noisy text into clean, structured fields ready for downstream systems.",
    icon: "ScanText",
    tags: ["OCR", "Semantic Parsing", "Pipelines"],
  },
  {
    title: "Privacy-First AI Architecture",
    description:
      "Every AI pipeline is designed around a zero-egress guarantee for sensitive data, satisfying HIPAA and internal privacy requirements by construction, not policy alone.",
    icon: "ShieldCheck",
    tags: ["Privacy", "HIPAA", "Compliance"],
  },
  {
    title: "Structured Output Automation",
    description:
      "Validated, normalized extraction results delivered as CSV / system-ready payloads directly into medical and billing workflows.",
    icon: "FileOutput",
    tags: ["CSV", "Automation", "Workflows"],
  },
  {
    title: "Prompt Engineering for Extraction",
    description:
      "Extraction schemas and prompt templates versioned independently from application code, enabling fast iteration on accuracy without redeploying the app.",
    icon: "Sparkles",
    tags: ["Prompt Engineering", "Schema Design"],
  },
  {
    title: "Validation-Guarded Generation",
    description:
      "A dedicated validation/normalization layer guards against LLM non-determinism before any extracted field reaches a production system.",
    icon: "CheckCircle2",
    tags: ["Reliability", "Guardrails"],
  },
];

export const architectureLayers: ArchitectureLayer[] = [
  { label: "UIKit / SwiftUI", description: "Presentation layer — accessible, high-performance native interfaces." },
  { label: "MVVM / VIPER / POP", description: "View models & modules keep business logic framework-independent and testable." },
  { label: "Repository Pattern", description: "Single source of truth mediating between local persistence and remote APIs." },
  { label: "Use Cases", description: "Encapsulated business rules, independently testable and reusable across features." },
  { label: "Networking", description: "REST / WebSocket clients (Alamofire) with resilient offline-aware request handling." },
  { label: "CoreData / SQLite", description: "Offline-first local persistence — the app works fully without connectivity." },
  { label: "REST APIs", description: "Backend integration boundary for sync, auth, and business data." },
  { label: "Firebase / Cloud", description: "Push notifications, analytics, and cloud service integration." },
  { label: "AI Layer", description: "Locally hosted LLM inference (Mistral 7B) for privacy-first, on-device data extraction." },
];
