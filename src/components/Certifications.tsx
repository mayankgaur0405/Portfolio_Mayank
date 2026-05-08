import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, ExternalLink } from "lucide-react";

const CERTS = [
  {
    title: "Data Analytics Certification",
    org: "Deloitte",
    status: "Ongoing",
    url: "",
  },
  {
    title: "MERN Stack Certification",
    org: "Apna College",
    status: "Completed",
    url: "https://drive.google.com/file/d/135K5hATCvZlVgs1ylvO1Enz0j4U-udmq/view?usp=drivesdk",
  },
];

export default function Certifications() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Certifications
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Industry <span className="gradient-text">certified</span>
          </h2>
        </motion.div>

        {/* Cert cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {CERTS.map((cert, i) => {
            const Wrapper = cert.url ? "a" : "div";
            const linkProps = cert.url
              ? { href: cert.url, target: "_blank" as const, rel: "noopener noreferrer" }
              : {};
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
              >
                <Wrapper
                  {...(linkProps as any)}
                  className="group relative p-8 rounded-2xl border border-border/50 bg-muted/10 hover:border-primary/20 transition-all text-center block"
                >
                  {/* Icon */}
                  <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Award size={36} className="text-primary" />
                  </div>

                  {/* Cert name */}
                  <h3 className="font-bold text-foreground mb-2 leading-tight text-lg">
                    {cert.title}
                  </h3>

                  {/* Org */}
                  <div className="flex items-center justify-center gap-1.5 text-sm text-muted-foreground mb-2">
                    <Award size={14} className="text-primary" />
                    {cert.org}
                  </div>

                  {/* Status */}
                  <span
                    className={`inline-block px-3 py-1 text-xs font-mono rounded-full ${
                      cert.status === "Completed"
                        ? "bg-green-500/10 text-green-400 border border-green-500/20"
                        : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                    }`}
                  >
                    {cert.status}
                  </span>

                  {/* Verify link indicator */}
                  {cert.url && (
                    <div className="flex items-center justify-center gap-1 mt-4 text-xs text-primary">
                      <ExternalLink size={12} />
                      View Certificate
                    </div>
                  )}
                </Wrapper>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
