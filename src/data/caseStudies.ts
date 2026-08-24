import type { CaseStudy } from "@/types";

export const caseStudies: CaseStudy[] = [
  {
    slug: "ai-secure-data-extraction",
    projectSlug: "ai-secure-data-extraction",
    title: "AI-Based Secure Data Extraction Platform",
    subtitle:
      "Designing a zero-data-leakage, locally hosted LLM pipeline for HIPAA-sensitive healthcare documents",
    cover: "aurora-violet",
    businessProblem:
      "Healthcare operations teams were manually keying patient details, insurance data, and identifiers out of scanned documents into downstream billing and medical record systems — slow, error-prone, and entirely dependent on headcount. Cloud AI extraction services were evaluated and rejected: routing protected health information through third-party inference APIs conflicted with HIPAA obligations and internal privacy policy. The mandate was clear — build extraction automation that never lets sensitive data leave the private network.",
    technicalChallenges: [
      "Running LLM inference entirely on-device / on-premises, with no external API calls for the document content itself.",
      "Getting production-usable extraction accuracy out of a 7B-parameter open model (Mistral 7B Instruct) rather than a frontier-scale hosted model.",
      "Handling noisy OCR output (skewed scans, inconsistent form layouts) without silently propagating corrupted fields downstream.",
      "Producing deterministic, system-ready structured output (CSV) from an inherently non-deterministic generative model.",
    ],
    architecture: {
      overview:
        "A linear, auditable pipeline: every document passes through OCR, then local LLM semantic extraction, then a validation/normalization layer, before structured output ever reaches a downstream system. Each stage is independently testable and independently deployable.",
      layers: [
        {
          name: "OCR Ingestion",
          description:
            "Scanned healthcare documents are converted to text while preserving layout hints that help downstream parsing disambiguate fields.",
        },
        {
          name: "Local LLM Inference",
          description:
            "Mistral 7B Instruct runs fully within the private environment. No document content is transmitted to any third-party inference service — this is the core privacy guarantee of the system.",
        },
        {
          name: "Semantic Field Extraction",
          description:
            "Prompt-engineered extraction turns OCR text into structured candidates: patient details, insurance data, identifiers.",
        },
        {
          name: "Validation & Normalization",
          description:
            "Extracted fields are validated against expected formats and normalized before being accepted as final output — the guardrail against LLM non-determinism.",
        },
        {
          name: "Structured Output",
          description:
            "Validated data is written as CSV / system-ready payloads consumed directly by medical and billing workflows.",
        },
      ],
    },
    codeStructure: [
      "OCR adapter layer decoupled from the extraction engine, so the OCR backend can be swapped without touching parsing logic.",
      "Prompt templates and extraction schemas versioned separately from application code, so extraction behavior can be tuned without a full redeploy.",
      "Validation/normalization implemented as pure, independently unit-tested functions — critical given the non-deterministic upstream model output.",
    ],
    performanceOptimization: [
      "Reduced manual document processing time by roughly 60% by automating the extraction of structured fields.",
      "Tuned local inference batching to balance document throughput against available on-premises compute.",
    ],
    testingStrategy: [
      "Golden-document regression suite: a fixed set of representative healthcare documents with known-correct expected output, re-run on every pipeline change.",
      "Field-level validation tests to catch silent extraction drift before it reaches production output.",
    ],
    deployment: [
      "Deployed entirely within the private/on-premises environment to preserve the zero-data-leakage guarantee.",
      "Structured outputs (CSV / system-ready) delivered directly into existing medical and billing workflow systems.",
    ],
    lessonsLearned: [
      "A smaller, locally hosted model with a tightly engineered extraction schema and validation layer can outperform a larger hosted model constrained by compliance requirements.",
      "The validation/normalization layer — not the LLM prompt — is where most of the real production reliability work happens.",
    ],
  },
  {
    slug: "truecharge",
    projectSlug: "truecharge",
    title: "TrueCharge — Healthcare Revenue Cycle Management",
    subtitle: "A HIPAA-compliant RCM platform automating scheduling, visit tracking, and billing routing",
    cover: "aurora-blue",
    businessProblem:
      "Healthcare billing operations depend on accurate, timely visit and scheduling data flowing into coding and billing workflows. Manual scheduling and visit tracking introduced delays and errors that directly affected revenue cycle timelines, while any client application handling this data had to meet HIPAA compliance requirements end to end.",
    technicalChallenges: [
      "Automating daily scheduling, visit tracking, and routing while keeping the app usable for field staff with inconsistent connectivity.",
      "Maintaining HIPAA-aligned handling of patient and billing data across the client, sync layer, and local storage.",
      "Sustaining a long-lived (2018–present) product through multiple iterations of architecture, iOS versions, and team composition.",
    ],
    architecture: {
      overview:
        "An MVVM client backed by a CoreData offline store, with a repository layer mediating between local state and REST sync — so scheduling, visit, and routing data remain usable offline and reconcile predictably once connectivity returns.",
      layers: [
        { name: "MVVM Presentation", description: "SwiftUI/UIKit views bound to view models that stay framework-agnostic and testable." },
        { name: "Repository Layer", description: "Mediates between CoreData and REST APIs, providing a single source of truth to the view models." },
        { name: "CoreData Offline Store", description: "Local persistence for scheduling, visit, and routing data, usable with no connectivity." },
        { name: "Scheduling & Routing Engine", description: "Automates daily scheduling, visit tracking, and routing for coding and billing teams." },
        { name: "Coding & Billing Integration", description: "Feeds validated, structured visit and scheduling data into downstream billing systems." },
      ],
    },
    codeStructure: [
      "Clear separation between view models and the repository layer, keeping business logic independent of UIKit/SwiftUI so it stays testable across iOS releases.",
      "Sync conflict resolution isolated into its own module, so offline-first edge cases are covered without complicating the main data flow.",
    ],
    performanceOptimization: [
      "Automated scheduling, visit tracking, and routing reduced manual coordination overhead for coding and billing teams.",
      "Offline-first CoreData design kept the app fully functional in low/no-connectivity field conditions.",
    ],
    testingStrategy: [
      "Unit and UI test suites covering scheduling and routing logic, in line with the broader engineering practice of automated testing across Extreme Agile's iOS products.",
      "HIPAA-aligned data handling reviewed as part of the release process given the product's healthcare compliance requirements.",
    ],
    deployment: [
      "Continuously delivered and maintained as a long-running production product since December 2018.",
    ],
    lessonsLearned: [
      "A long-lived healthcare product rewards investing early in a clean repository/offline-sync boundary — it's what let the app absorb years of iteration without a rewrite.",
      "Compliance requirements (HIPAA) are easiest to satisfy when they're treated as architectural constraints from day one, not retrofitted.",
    ],
  },
  {
    slug: "isignin",
    projectSlug: "isignin",
    title: "iSignin — Enterprise Authentication Platform",
    subtitle: "Secure, offline-capable authentication for thousands of enterprise users",
    cover: "aurora-indigo",
    businessProblem:
      "Enterprise clients needed secure user verification that held up for thousands of active users, including staff who needed to authenticate and keep working while offline or on unreliable networks — without weakening the platform's security guarantees.",
    technicalChallenges: [
      "Encrypting locally stored credentials and session state without adding noticeable login latency.",
      "Designing session handling that supports genuine offline access while still enforcing expiry, revocation, and refresh semantics correctly once connectivity returns.",
      "Scaling the authentication design to thousands of concurrent active enterprise users.",
    ],
    architecture: {
      overview:
        "An encrypted local credential/session store sits behind a session lifecycle manager that governs refresh, expiry, and offline grace periods, in front of the authentication API and enterprise identity integration layer.",
      layers: [
        { name: "Encrypted Local Storage", description: "Credentials and session tokens encrypted at rest on-device." },
        { name: "Session Lifecycle Manager", description: "Governs token refresh, expiry, and offline grace-period logic." },
        { name: "Authentication API", description: "Handles verification and issues/refreshes session tokens." },
        { name: "Enterprise Identity Integration", description: "Connects the mobile authentication layer to enterprise-side identity systems." },
      ],
    },
    codeStructure: [
      "Session lifecycle logic isolated from UI and networking code, so offline-grace and expiry rules could be unit tested independently of any live network call.",
      "Encryption/decryption of local storage centralized behind a single interface to avoid ad hoc, inconsistent handling of sensitive data across the app.",
    ],
    performanceOptimization: [
      "Session handling designed to support offline access for thousands of active users without a security trade-off.",
      "Encrypted storage tuned to avoid adding perceptible latency to the login and session-restore paths.",
    ],
    testingStrategy: [
      "Targeted test coverage on session expiry, refresh, and offline-grace edge cases — the highest-risk logic in an authentication system.",
    ],
    deployment: [
      "Delivered and maintained as an enterprise authentication platform from February 2022 through December 2023.",
    ],
    lessonsLearned: [
      "Offline-capable authentication is a session-lifecycle problem more than a networking problem — most of the hard decisions live in expiry and grace-period rules, not the API layer.",
      "Centralizing encrypted storage access behind one interface early prevents inconsistent security handling as the codebase grows.",
    ],
  },
];

export const getCaseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);
