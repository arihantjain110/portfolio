import type { SkillCategory } from "@/types";

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    icon: "Code2",
    skills: ["Swift", "Objective-C", "C"],
  },
  {
    category: "UI Frameworks",
    icon: "LayoutPanelLeft",
    skills: ["SwiftUI", "UIKit"],
  },
  {
    category: "Architecture",
    icon: "Network",
    skills: ["VIPER", "MVVM", "MVC", "POP (Protocol-Oriented Programming)", "Repository Pattern"],
  },
  {
    category: "Data & Persistence",
    icon: "Database",
    skills: ["CoreData", "SQLite", "Offline-first Sync"],
  },
  {
    category: "Networking",
    icon: "Globe",
    skills: ["REST APIs", "WebSockets", "Alamofire"],
  },
  {
    category: "Concurrency & Performance",
    icon: "Cpu",
    skills: ["Multi-threading", "Grand Central Dispatch", "Memory Profiling"],
  },
  {
    category: "Dependency Injection",
    icon: "Puzzle",
    skills: ["Swinject", "Resolver"],
  },
  {
    category: "Tooling & Delivery",
    icon: "Wrench",
    skills: ["Git", "JIRA", "Swift Package Manager", "CI/CD"],
  },
  {
    category: "Testing",
    icon: "FlaskConical",
    skills: ["XCTest", "UI Testing", "Automated Regression Suites"],
  },
  {
    category: "AI & On-Device LLMs",
    icon: "BrainCircuit",
    skills: [
      "Locally Hosted LLM Inference (Mistral 7B Instruct)",
      "OCR Pipelines",
      "Semantic Data Extraction",
      "Prompt Engineering",
      "Privacy-First / HIPAA-Aligned AI Design",
    ],
  },
];
