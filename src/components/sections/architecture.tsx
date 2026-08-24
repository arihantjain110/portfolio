"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { architectureLayers } from "@/data/aiShowcase";
import { SectionHeading } from "@/components/shared/section-heading";

export function Architecture() {
  return (
    <section id="architecture" className="relative py-16 sm:py-20">
      <div className="section-container">
        <SectionHeading
          eyebrow="Architecture"
          title="One layered system, from UI to on-device AI"
          description="The same disciplined layering — presentation, business logic, data, network, AI — reused and adapted across every enterprise product."
        />

        <div className="mx-auto mt-16 flex max-w-md flex-col items-center">
          {architectureLayers.map((layer, i) => (
            <div key={layer.label} className="flex w-full flex-col items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="panel w-full rounded-xl px-5 py-4 text-center transition-colors hover:border-foreground/20"
              >
                <p className="font-heading text-sm font-semibold text-foreground sm:text-base">
                  {layer.label}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {layer.description}
                </p>
              </motion.div>
              {i < architectureLayers.length - 1 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 + 0.2 }}
                  className="flex h-8 items-center text-muted-foreground"
                >
                  <ArrowDown className="h-4 w-4" />
                </motion.div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
