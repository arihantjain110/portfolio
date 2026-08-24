"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Download, ArrowRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/profile";

const stack = ["Swift", "SwiftUI", "UIKit", "Clean Architecture", "On-Device AI"];

export function Hero() {
  return (
    <section className="relative pt-16 sm:pt-20">
      <div className="section-container flex flex-col items-center py-14 text-center sm:py-20 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative h-24 w-24 overflow-hidden rounded-full border border-border bg-muted sm:h-28 sm:w-28"
        >
          <Image
            src="/profile.jpg"
            alt={profile.name}
            fill
            sizes="112px"
            className="object-cover"
            priority
          />
        </motion.div>

        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="eyebrow mt-5"
        >
          {profile.title}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl"
        >
          {profile.tagline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 max-w-2xl text-balance text-lg leading-relaxed text-muted-foreground"
        >
          {profile.yearsExperience}+ years building enterprise healthcare, fintech-style
          security, and AI-integrated mobile applications using Swift, SwiftUI, UIKit, Clean
          Architecture, and offline-first systems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="/resume/Arihant-Jain-Resume.pdf"
            download
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-opacity hover:opacity-85"
          >
            <Download className="h-4 w-4" />
            Download Resume
          </a>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            View Projects
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          {[
            { href: profile.social.github, icon: FaGithub, label: "GitHub" },
            { href: profile.social.linkedin, icon: FaLinkedin, label: "LinkedIn" },
            { href: `mailto:${profile.social.email}`, icon: Mail, label: "Email" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-border pt-8"
        >
          {stack.map((item) => (
            <span key={item} className="text-sm font-medium text-muted-foreground">
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
