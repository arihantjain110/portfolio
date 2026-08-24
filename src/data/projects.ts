import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "ai-secure-data-extraction",
    name: "AI-Based Secure Data Extraction Platform",
    tagline: "Privacy-first, locally hosted LLM pipeline for healthcare document processing",
    domain: "Healthcare · AI",
    period: "Oct 2025 – Present",
    cover: "aurora-violet",
    technologies: ["Mistral 7B Instruct", "Local LLM Inference", "OCR", "Swift", "HIPAA", "CSV Pipelines"],
    problem:
      "Healthcare operations teams needed to extract structured fields (patient details, insurance data, identifiers) from large volumes of unstructured documents, but sending sensitive medical data to third-party cloud AI providers was a non-starter under HIPAA and internal privacy policy.",
    solution:
      "Designed and implemented an AI-based data extraction system using a locally hosted LLM (Mistral 7B Instruct) so inference never leaves the private network. Documents are OCR'd, then semantically parsed by the local model into structured fields, with CSV and system-ready outputs delivered directly into downstream medical and billing workflows.",
    architecture:
      "OCR ingestion layer → local LLM inference service (Mistral 7B Instruct, on-device/self-hosted) → semantic field-extraction & validation layer → structured output writer (CSV / system-ready payloads) → downstream billing and medical record systems.",
    responsibilities: [
      "Designed the end-to-end architecture for on-device/local LLM inference with zero external data egress.",
      "Integrated OCR pipelines with LLM-based semantic parsing for high-accuracy structured outputs.",
      "Defined the structured output contract (CSV / system-ready) for downstream medical and billing workflows.",
      "Owned compliance alignment with HIPAA and internal privacy requirements throughout the pipeline design.",
    ],
    performance: [
      { label: "Manual Processing Time", value: "-60%" },
      { label: "Data Egress", value: "Zero (on-device inference)" },
      { label: "Compliance", value: "HIPAA-aligned" },
    ],
    challenges: [
      "Achieving production-grade extraction accuracy from a 7B parameter model without cloud-scale compute.",
      "Balancing local inference latency against throughput requirements for batch document processing.",
      "Designing OCR-to-LLM handoff that tolerates noisy scans without silently corrupting structured fields.",
    ],
    links: {
      caseStudySlug: "ai-secure-data-extraction",
    },
    featured: true,
  },
  {
    slug: "truecharge",
    name: "TrueCharge",
    tagline: "HIPAA-compliant healthcare revenue cycle management platform",
    domain: "Healthcare · Fintech-style Security",
    period: "Dec 2018 – Present",
    cover: "aurora-blue",
    technologies: ["Swift", "SwiftUI", "MVVM", "CoreData", "REST APIs", "HIPAA"],
    problem:
      "Healthcare billing teams needed a reliable way to manage revenue cycles across scheduling, visit tracking, coding, and billing — with strict compliance requirements and field teams working from variable-connectivity locations.",
    solution:
      "Developed a HIPAA-compliant revenue cycle management application that automates daily scheduling, visit tracking, and routing, feeding accurate, timely data into coding and billing workflows.",
    architecture:
      "MVVM presentation layer → repository-backed domain layer → CoreData offline store with REST sync → scheduling/routing engine → coding & billing workflow integrations.",
    responsibilities: [
      "Owned mobile architecture and delivery as part of the long-running, multi-year product.",
      "Built automated scheduling, visit tracking, and routing features for field billing/coding teams.",
      "Ensured HIPAA-aligned handling of patient and billing data throughout the client application.",
    ],
    performance: [
      { label: "Workflow", value: "Automated scheduling & routing" },
      { label: "Compliance", value: "HIPAA-compliant" },
    ],
    challenges: [
      "Keeping scheduling and visit data consistent for field staff operating with intermittent connectivity.",
      "Maintaining a long-lived (2018–present) codebase through multiple architecture and platform iterations.",
    ],
    links: {
      caseStudySlug: "truecharge",
    },
    featured: true,
  },
  {
    slug: "isignin",
    name: "iSignin",
    tagline: "Enterprise authentication platform for secure user verification",
    domain: "Enterprise · Security",
    period: "Feb 2022 – Dec 2023",
    cover: "aurora-indigo",
    technologies: ["Swift", "Encrypted Local Storage", "Session Management", "Offline Access"],
    problem:
      "Enterprise clients needed a secure authentication solution supporting thousands of active users, including reliable session handling when devices had intermittent or no connectivity.",
    solution:
      "Designed a secure enterprise authentication solution with encrypted local storage and robust session handling, supporting full offline access for thousands of active users.",
    architecture:
      "Encrypted local credential/session store → session lifecycle manager (refresh, expiry, offline grace) → authentication API layer → enterprise identity integration.",
    responsibilities: [
      "Designed the secure, encrypted local storage model for credentials and session state.",
      "Implemented robust session handling supporting offline access at scale.",
    ],
    performance: [
      { label: "Active Users Supported", value: "Thousands" },
      { label: "Offline Access", value: "Fully supported" },
    ],
    challenges: [
      "Guaranteeing session integrity and security guarantees while supporting extended offline access windows.",
      "Encrypting and rotating locally stored credentials without degrading login performance.",
    ],
    links: {
      caseStudySlug: "isignin",
    },
    featured: true,
  },
  {
    slug: "lsp",
    name: "LSP — Speaker Management Platform",
    tagline: "Global platform for pharmaceutical speaker programs and events",
    domain: "Pharmaceutical · Enterprise",
    period: "Dec 2018 – Dec 2020",
    cover: "aurora-teal",
    technologies: ["Swift", "REST APIs", "Multi-region Deployment"],
    problem:
      "Pharmaceutical companies needed a global system to manage speaker programs — speakers, venues, events, invitations, and admin controls — consistently across multiple regions.",
    solution:
      "Built a global platform managing speaker programs and events across multiple regions, covering speaker, venue, and event scheduling, invitations, and admin controls, architected for scalable global deployment.",
    architecture:
      "Modular scheduling and invitation engine → regionalized data model → admin control layer → multi-region deployment topology.",
    responsibilities: [
      "Implemented speaker, venue, and event scheduling with invitations and admin controls.",
      "Architected the system for scalable, multi-region global deployment.",
    ],
    performance: [{ label: "Deployment", value: "Multi-region, global" }],
    challenges: [
      "Modeling event/speaker scheduling logic that stayed consistent across regional regulatory differences.",
      "Scaling admin controls and invitations to a global, multi-region user base.",
    ],
    links: {},
    featured: false,
  },
  {
    slug: "metis-cds",
    name: "Metis (CDS)",
    tagline: "iPad POS ecosystem for multi-location retail and restaurant management",
    domain: "Retail · Restaurant Tech",
    period: "Jul 2015 – Jul 2018",
    cover: "aurora-amber",
    technologies: ["Swift", "Objective-C", "POS Systems", "KDS", "Analytics"],
    problem:
      "Multi-location restaurant and retail businesses needed a unified iPad-based system for ordering, inventory, kitchen display, and reporting.",
    solution:
      "Built a full-featured POS ecosystem supporting multi-location restaurant and retail businesses, delivering ordering, inventory, KDS (kitchen display system), analytics, and reporting modules.",
    architecture:
      "iPad POS client → order/inventory sync layer → kitchen display system (KDS) integration → analytics & reporting module.",
    responsibilities: [
      "Delivered ordering, inventory, KDS, analytics, and reporting modules.",
      "Supported multi-location restaurant and retail deployment scenarios.",
    ],
    performance: [{ label: "Deployment", value: "Multi-location retail & restaurant" }],
    challenges: [
      "Keeping order and inventory state synchronized in real time across multiple registers and locations.",
      "Building a kitchen display system responsive enough for live restaurant floor operations.",
    ],
    links: {},
    featured: false,
  },
  {
    slug: "mizon",
    name: "Mizon",
    tagline: "Hyperlocal e-commerce platform for real-time deal discovery",
    domain: "E-commerce · Consumer",
    period: "Apr 2015 – Jul 2018",
    cover: "aurora-rose",
    technologies: ["Swift", "Objective-C", "Location Services", "Push Notifications"],
    problem:
      "Consumers needed a way to discover nearby deals in real time, tied to their current location.",
    solution:
      "Developed a location-aware, hyperlocal deal discovery experience with real-time push notifications for nearby offers.",
    architecture:
      "Location services layer → geofenced deal matching → real-time notification delivery.",
    responsibilities: [
      "Developed location-aware deal discovery with real-time notifications.",
    ],
    performance: [{ label: "Discovery Model", value: "Real-time, location-aware" }],
    challenges: [
      "Balancing geolocation accuracy against battery consumption on consumer devices.",
      "Delivering timely push notifications without overwhelming users with noise.",
    ],
    links: {},
    featured: false,
  },
];

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects.filter((p) => p.featured);
