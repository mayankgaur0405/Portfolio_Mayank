import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Building2, Calendar, MapPin } from "lucide-react";

const EXPERIENCE = [
  {
    company: "PE Front Office",
    role: "Software Developer Engineer",
    location: "Gurugram, IN (On-site)",
    period: "May 2026 – Present",
    bullets: [
      "Developing scalable LAMP applications with optimized backend logic and efficient database performance.",
    ],
    tags: ["PHP", "MySQL", "Apache", "Linux", "LAMP Stack"],
  },
  {
    company: "AventIQ",
    role: "Software Intern",
    location: "Delhi, IN (On-site)",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "Worked on client project GreenLeaf, built TMS (Task Management System) and developed features of EMS (Employee Management System) for the company.",
    ],
    tags: ["JavaScript", "Node.js", "React.js", "MongoDB"],
  },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Experience
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Where I've <span className="gradient-text">shipped</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-border to-transparent" />

          {EXPERIENCE.map((exp, i) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className="relative pl-8 md:pl-20 pb-12"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-8 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-primary bg-background shadow-lg shadow-primary/30" />

              {/* Card */}
              <div className="p-6 md:p-8 rounded-2xl border border-border/50 bg-muted/10 hover:border-primary/20 transition-colors">
                {/* Header row */}
                <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Building2 size={16} className="text-primary" />
                      <span className="text-sm font-semibold text-primary">{exp.company}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{exp.role}</h3>
                  </div>
                  <div className="flex flex-col items-end gap-1 text-xs text-muted-foreground font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={12} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 mb-6">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
