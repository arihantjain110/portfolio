import type { Product } from "@/types";

export const products: Product[] = [
  {
    slug: "laminai",
    name: "LaminAI",
    tagline: "AI-powered video & document analysis and quiz-generation SaaS",
    role: "Developer & Manager",
    domain: "AI SaaS · EdTech",
    cover: "aurora-indigo",
    screenshot: "/images/products/laminai.jpg",
    description:
      "A Flask-based SaaS that turns YouTube videos and uploaded documents into transcripts, summaries, and auto-generated quizzes — built for learners and teams who need to extract structured knowledge from long-form media fast.",
    highlights: [
      "YouTube-to-transcript pipeline (yt-dlp + pydub) feeding LLM summarization and quiz generation via Groq for fast inference",
      "Multi-format document analysis — PDF, Word, PowerPoint, Excel — parsed with pdfplumber, python-docx/pptx, and openpyxl",
      "Google OAuth + password auth (Authlib, Flask-Login, Werkzeug), with SQLAlchemy-backed users, subscriptions, and credit tracking",
      "Dual payment gateways — Stripe and Razorpay — for international and India-based billing",
    ],
    technologies: [
      "Flask",
      "Flask-SQLAlchemy",
      "Groq",
      "yt-dlp",
      "pdfplumber",
      "Stripe",
      "Razorpay",
    ],
    links: {
      live: "https://laminai.tech/",
    },
  },
  {
    slug: "trippilotai",
    name: "TrippilotAI",
    tagline: "AI-powered itinerary planning and full-service travel portal",
    role: "Developer & Project Manager",
    domain: "AI SaaS · Travel",
    cover: "aurora-teal",
    screenshot: "/images/products/trippilotai.jpg",
    description:
      "A production travel portal shipped for a real client engagement — directed end-to-end using AI-assisted development, then reviewed, hardened, and secured for production before delivery.",
    highlights: [
      "LLM-driven chat assistant for itinerary planning with intent detection and personalized recommendations (Groq/OpenAI)",
      "Full travel-portal feature set — destinations, hotels, blogs, reviews, sponsored listings, lead capture, admin dashboard, and agent portal",
      "FastAPI + PostgreSQL service layer with NextAuth authentication and Mapbox/Google Maps integration",
      "Directed AI-generated code into a coherent, client-ready product — fixed SQL injection risks and tightened auth and form validation for production readiness",
      "PDF itinerary export for client-ready deliverables",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "PostgreSQL",
      "NextAuth",
      "Mapbox",
    ],
    links: {
      live: "https://trippilotai.io/",
    },
  },
];

export const getProductBySlug = (slug: string) => products.find((p) => p.slug === slug);
