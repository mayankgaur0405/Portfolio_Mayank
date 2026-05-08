import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ExternalLink, Code2, QrCode, BarChart3, Recycle, StickyNote, Bug, Github } from "lucide-react";

const PROJECTS = [
  {
    icon: Code2,
    title: "Dev2Gether",
    subtitle: "MERN Stack · Monaco Editor · Socket.io · AI",
    description:
      "Real-time collaborative IDE with AI assistant, multi-language support, and live code syncing for seamless pair programming.",
    bullets: [
      "Built real-time collaborative IDE with AI assistant for code suggestions and debugging.",
      "Implemented multi-language support with Monaco Editor and live code syncing via Socket.io.",
    ],
    github: "https://github.com/mayankgaur0405/Dev2Gether.git",
    live: "https://dev2gether-vaky.onrender.com",
    gradient: "from-violet-500/20 to-purple-500/20",
    accentColor: "text-violet-400",
  },
  {
    icon: QrCode,
    title: "MG Virtual Line",
    subtitle: "MERN Stack · Socket.io · QR Code",
    description:
      "First QR-based digital token queue system with real-time updates, multi-vendor support, and authentication.",
    bullets: [
      "Developed QR-based queue system with real-time updates and multi-vendor support.",
      "Implemented user authentication and live token tracking via Socket.io.",
    ],
    github: "https://github.com/mayankgaur0405/MG-Virtual-Line.git",
    live: "https://mg-virtual-line-h9jc.onrender.com/",
    gradient: "from-emerald-500/20 to-green-500/20",
    accentColor: "text-emerald-400",
  },
  {
    icon: BarChart3,
    title: "Retail Revenue Assurance",
    subtitle: "Streamlit · Scikit-Learn · Pandas · Python",
    description:
      "Fraud analytics dashboard with Isolation Forest detecting anomalous refund patterns for retail revenue assurance.",
    bullets: [
      "Built interactive Streamlit dashboard with Isolation Forest for anomaly detection.",
      "Implemented data visualization and refund pattern analysis for fraud detection.",
    ],
    github: "https://github.com/mayankgaur0405/retail-revenue-analytics.git",
    live: "https://retail-revenue-analytics-kkvxzxi6vdsnxqjutcxxlm.streamlit.app/",
    gradient: "from-cyan-500/20 to-blue-500/20",
    accentColor: "text-cyan-400",
  },
  {
    icon: Recycle,
    title: "IntelliBin",
    subtitle: "Python · OpenCV · Deep Learning",
    description:
      "AI-based smart waste classification system with detection pipeline and real-time monitoring dashboard.",
    bullets: [
      "Built AI-based waste classification system using deep learning and computer vision.",
      "Implemented real-time monitoring dashboard with detection pipeline for waste categorization.",
    ],
    github: "https://github.com/mayankgaur0405/IntelliBin-Waste-Detection",
    gradient: "from-indigo-500/20 to-purple-500/20",
    accentColor: "text-indigo-400",
  },
  {
    icon: StickyNote,
    title: "NotesTaking Website",
    subtitle: "Python · Django",
    description:
      "Full-featured notes taking web application built with Python and Django with user authentication and CRUD operations.",
    bullets: [
      "Built a complete notes management system with user registration and authentication.",
    ],
    github: "https://github.com/mayankgaur0405/Notes_Taking_Website_Python_Django.git",
    live: "https://django-notes-app-lat1.onrender.com/register/",
    gradient: "from-amber-500/20 to-orange-500/20",
    accentColor: "text-amber-400",
  },
  {
    icon: Bug,
    title: "Issue Tracker",
    subtitle: "Java · Spring Boot",
    description:
      "Issue tracking application built with Java and Spring Boot for managing and tracking project issues efficiently.",
    bullets: [
      "Developed a full-stack issue tracker with Spring Boot backend and web-based interface.",
    ],
    github: "https://github.com/mayankgaur0405/issue-tracker-java-springboot.git",
    live: "https://issue-tracker-java-springboot.onrender.com",
    gradient: "from-rose-500/20 to-pink-500/20",
    accentColor: "text-rose-400",
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Projects
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Things I've <span className="gradient-text">built</span>
          </h2>
        </motion.div>

        {/* Project cards */}
        <div className="grid gap-8">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.15 }}
              className="group relative overflow-hidden rounded-3xl border border-border/50 bg-muted/10 hover:border-primary/20 transition-all duration-500"
            >
              {/* Gradient background glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative p-8 md:p-10">
                {/* Top row: icon + title */}
                <div className="flex items-start gap-4 mb-4">
                  <div className={`p-3 rounded-2xl bg-muted/50 ${project.accentColor}`}>
                    <project.icon size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl md:text-2xl font-bold text-foreground mb-1">
                      {project.title}
                    </h3>
                    <p className="text-xs font-mono text-muted-foreground tracking-wide">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Bullet points */}
                <ul className="space-y-2 mb-6">
                  {project.bullets.map((bullet, j) => (
                    <li
                      key={j}
                      className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span
                        className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${project.accentColor} opacity-60`}
                        style={{ backgroundColor: "currentColor" }}
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>

                {/* Links */}
                <div className="flex items-center gap-4">
                  {"github" in project && project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Github size={16} />
                      GitHub
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {"live" in project && project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      Live Demo
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
