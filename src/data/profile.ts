import type { Profile, Stat, CoreValue } from "@/types";

export const profile: Profile = {
  name: "Arihant Jain",
  initials: "AJ",
  title: "Staff iOS Developer / Senior Mobile Architect",
  tagline: "Building Scalable Mobile Experiences That Enterprises Trust",
  location: "Noida, India",
  yearsExperience: 12,
  summary:
    "Senior Mobile Architect with 12+ years of experience designing, developing, and delivering enterprise-scale, secure, and high-performance mobile applications across iOS and Android. Expert in Swift, SwiftUI, UIKit, and modern architectures including VIPER, MVVM, MVC, and POP. Proven leader with ownership of system design, delivery timelines, modularization, CI/CD pipelines, and privacy-first AI solutions using locally hosted LLMs. Extensive experience in healthcare (HIPAA), fintech-style security, and offline-first systems.",
  philosophy: [
    "Architecture is a series of decisions that make change cheap later, not clever now. I default to modular, testable boundaries — VIPER, MVVM, or POP depending on team size and product lifecycle — so features can move independently and regressions stay contained.",
    "Offline-first isn't a feature, it's a constraint that should shape the data layer from day one. I design around CoreData/SQLite repositories with clear sync boundaries so the network is an optimization, not a dependency.",
    "AI should extend engineering judgment, not replace review. Every AI-assisted pipeline I ship — from local LLM extraction to automated test scaffolding — keeps a human-verifiable, auditable output, especially in regulated domains like healthcare.",
    "Ownership means the system design, the delivery timeline, and the 2am pager alert all belong to the same person. I optimize for on-call sanity as much as feature velocity.",
  ],
  values: [
    {
      title: "Clean Architecture",
      description:
        "Modular, layered systems (VIPER, MVVM, POP, Repository pattern) that keep business logic independent of frameworks and UI.",
      icon: "Layers",
    },
    {
      title: "Offline-First Systems",
      description:
        "CoreData and SQLite-backed data layers designed so the app is fully usable without connectivity, with predictable sync semantics.",
      icon: "WifiOff",
    },
    {
      title: "Privacy-First AI",
      description:
        "Locally hosted LLM inference for sensitive data — zero data leakage, full HIPAA and privacy-regulation compliance by design.",
      icon: "ShieldCheck",
    },
    {
      title: "Performance Optimization",
      description:
        "Profiling-driven engineering: multithreading with GCD, memory optimization, and measurable crash-free and latency targets.",
      icon: "Gauge",
    },
    {
      title: "Mentoring & Leadership",
      description:
        "Leading and mentoring cross-functional teams of 6–10 iOS, Android, and cross-platform engineers, raising code quality bar-wide.",
      icon: "Users",
    },
    {
      title: "Delivery Ownership",
      description:
        "End-to-end ownership of system design and delivery timelines as an individual contributor across concurrent enterprise products.",
      icon: "Target",
    },
  ] as CoreValue[],
  social: {
    github: "https://github.com/arihant-jain08",
    linkedin: "https://www.linkedin.com/in/arihantjain110/",
    email: "arihantjain110@gmail.com",
    phone: "+91 8561073404",
  },
  availability: {
    status: "limited",
    message: "Selectively open to Staff/Principal iOS & Mobile Architecture roles",
  },
};

export const stats: Stat[] = [
  { label: "Years Experience", value: 12, suffix: "+", icon: "CalendarRange" },
  { label: "Enterprise Apps Delivered", value: 5, suffix: "+", icon: "Rocket" },
  { label: "Engineers Mentored", value: 10, suffix: "+", icon: "Users" },
  { label: "Reduced Maintenance Effort", value: 30, suffix: "%", icon: "Wrench" },
  { label: "Improved Testability", value: 40, suffix: "%", icon: "FlaskConical" },
  { label: "Fewer Post-Release Issues", value: 35, suffix: "%", icon: "ShieldCheck" },
];
