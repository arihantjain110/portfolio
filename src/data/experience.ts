import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "extreme-agile",
    role: "Staff iOS Developer",
    company: "Extreme Agile Pvt. Ltd",
    location: "Noida, India",
    startDate: "Oct 2018",
    endDate: "Present",
    summary:
      "Individual contributor owning end-to-end system design, technical decisions, and delivery timelines across multiple concurrent enterprise products.",
    achievements: [
      "Architected and developed 5+ enterprise-grade iOS applications with modular, scalable architectures, reducing long-term maintenance effort by 30%.",
      "Owned end-to-end system design as an individual contributor, led technical decisions and delivery timelines across multiple concurrent products.",
      "Led and mentored a cross-functional team of 6–10 iOS, Android, and cross-platform engineers, improving code quality and delivery predictability.",
      "Implemented VIPER, MVVM, and POP architecture, resulting in 40% improved testability and cleaner separation of concerns.",
      "Designed reusable Swift Package Manager–based frameworks, cutting feature development time by 25%.",
      "Built high-performance SwiftUI and UIKit interfaces with a focus on accessibility and smooth user experience.",
      "Integrated dependency injection (Swinject, Resolver) to enable scalable feature development and automated testing.",
      "Developed unit and UI test suites, increasing release stability and reducing post-release issues by 35%.",
      "Collaborated closely with Product, Backend, QA, DevOps, and senior stakeholders to align technical execution with business goals.",
    ],
    technologies: [
      "Swift",
      "SwiftUI",
      "UIKit",
      "VIPER",
      "MVVM",
      "POP",
      "Swift Package Manager",
      "Swinject",
      "XCTest",
      "CI/CD",
    ],
  },
  {
    id: "mizon-solution",
    role: "Senior iOS & Android Developer",
    company: "Mizon Solution Pvt. Ltd",
    location: "Noida, India",
    startDate: "May 2016",
    endDate: "Oct 2018",
    summary:
      "Developed and maintained native mobile applications used by thousands of users across iOS and Android.",
    achievements: [
      "Developed and maintained native mobile applications used by thousands of users.",
      "Built reusable components and shared business logic across platforms.",
      "Integrated Core Data, SQLite, REST APIs, push notifications, and analytics.",
    ],
    technologies: ["Swift", "Objective-C", "Android", "CoreData", "SQLite", "REST APIs"],
  },
  {
    id: "gemplus-infotech",
    role: "iOS Developer",
    company: "Gemplus Infotech Pvt. Ltd",
    location: "Jaipur, India",
    startDate: "Dec 2013",
    endDate: "Apr 2016",
    summary:
      "Delivered client-facing iOS applications across retail and enterprise domains for an IT solutions company.",
    achievements: [
      "Delivered multiple client-facing iOS applications across retail and enterprise domains.",
      "Worked with Objective-C and Swift on both legacy and modern codebases.",
      "Focused on performance profiling, memory optimization, and quality assurance.",
    ],
    technologies: ["Objective-C", "Swift", "Performance Profiling"],
  },
];

export const education = {
  degree: "B.Tech",
  institution: "Government Engineering College, Kota, Rajasthan",
  period: "2007 – 2011",
};
