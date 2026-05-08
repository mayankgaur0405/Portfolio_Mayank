import React, { useRef } from "react";
import { motion, useInView } from "motion/react";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Building software that{" "}
            <span className="gradient-text">scales</span>{" "}
            in production.
          </h2>
        </motion.div>

        {/* Summary + highlight grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left: prose summary */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              I'm a full stack developer with hands-on experience building
              scalable web applications using the MERN and LAMP stacks, with a
              strong foundation in data structures, algorithms, and system design.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg mb-6">
              Currently working as a{" "}
              <span className="text-foreground font-semibold">Software Developer Engineer at PE Front Office</span>,
              developing scalable LAMP applications with optimized backend logic and efficient database performance.
              Previously interned at <span className="text-foreground font-semibold">AventIQ</span>,
              building TMS and EMS features for client projects.
            </p>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Driven by one goal:{" "}
              <span className="text-foreground font-semibold">
                shipping clean, scalable software that solves real problems
              </span>
              .
            </p>
          </motion.div>

          {/* Right: JSON code block */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-2xl border border-border/50 bg-muted/20 overflow-hidden"
          >
            {/* Code block header */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border/50 bg-muted/30">
              <span className="w-3 h-3 rounded-full bg-red-500/60" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/60" />
              <span className="w-3 h-3 rounded-full bg-green-500/60" />
              <span className="ml-2 text-xs font-mono text-muted-foreground">expertise.json</span>
            </div>
            <pre className="p-5 text-xs sm:text-sm font-mono leading-relaxed overflow-x-auto">
              <code>
{`{
  `}<span className="text-primary">"expertise"</span>{`: [`}
{`
    {`}
{`
      `}<span className="text-primary">"category"</span>{`: `}<span className="text-green-400">"Full Stack (MERN)"</span>{`,`}
{`
      `}<span className="text-primary">"stack"</span>{`: `}<span className="text-green-400">"React + Node.js + Express + MongoDB"</span>{`,`}
{`
      `}<span className="text-primary">"focus"</span>{`: `}<span className="text-green-400">"Real-time collaborative applications"</span>
{`
    },`}
{`
    {`}
{`
      `}<span className="text-primary">"category"</span>{`: `}<span className="text-green-400">"LAMP Stack"</span>{`,`}
{`
      `}<span className="text-primary">"stack"</span>{`: `}<span className="text-green-400">"Linux + Apache + MySQL + PHP"</span>{`,`}
{`
      `}<span className="text-primary">"focus"</span>{`: `}<span className="text-green-400">"Scalable enterprise applications"</span>
{`
    },`}
{`
    {`}
{`
      `}<span className="text-primary">"category"</span>{`: `}<span className="text-green-400">"Data Analytics"</span>{`,`}
{`
      `}<span className="text-primary">"tools"</span>{`: [`}<span className="text-green-400">"Pandas"</span>{`, `}<span className="text-green-400">"NumPy"</span>{`, `}<span className="text-green-400">"Power BI"</span>{`]`}
{`
    },`}
{`
    {`}
{`
      `}<span className="text-primary">"category"</span>{`: `}<span className="text-green-400">"Open Source"</span>{`,`}
{`
      `}<span className="text-primary">"focus"</span>{`: `}<span className="text-green-400">"GSSoC'25 Contributor, 400+ GitHub contributions"</span>
{`
    }`}
{`
  ]`}
{`}`}
              </code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
