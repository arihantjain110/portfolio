import type { Testimonial } from "@/types";

/**
 * Sample testimonials — placeholders illustrating layout/tone only.
 * Replace with real, attributed quotes from colleagues, managers, or clients.
 * Each card is flagged `sample: true` and rendered with a visible "Sample" badge
 * until replaced.
 */
export const testimonials: Testimonial[] = [
  {
    name: "Add a real reviewer",
    role: "Engineering Manager",
    company: "Extreme Agile Pvt. Ltd",
    quote:
      "This is a sample testimonial slot. Replace with real feedback from a manager or teammate about ownership of system design, mentoring, or delivery — direct quotes land far better than generic praise.",
    sample: true,
  },
  {
    name: "Add a real reviewer",
    role: "Product Manager",
    company: "Client Engagement",
    quote:
      "This is a sample testimonial slot. A good one here would speak to cross-functional collaboration and how technical decisions were communicated to non-engineering stakeholders.",
    sample: true,
  },
  {
    name: "Add a real reviewer",
    role: "Senior iOS Engineer",
    company: "Mentee / Team Member",
    quote:
      "This is a sample testimonial slot. Consider a quote from someone mentored — speaks directly to the leadership and mentoring claims made elsewhere on this site.",
    sample: true,
  },
];
