import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ExternalLink, Trophy, Calendar, Github, Star, Code2, Users } from "lucide-react";

const ACHIEVEMENTS = [
  {
    icon: Users,
    title: "Founded GL PeerBajaj",
    description:
      "Created a mentorship platform connecting students for peer-to-peer learning and academic growth at GLBITM.",
    links: [
      { label: "Website", url: "https://gl-peer-bajaj.vercel.app/" },
      { label: "GitHub", url: "https://github.com/mayankgaur0405/GL-PeerBajaj.git" },
      { label: "Instagram", url: "https://www.instagram.com/gl.peerbajaj/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/gl-peerbajaj-62a692384/" },
    ],
    tags: ["Leadership", "Mentorship", "Platform"],
  },
  {
    icon: Star,
    title: "Open Source Contributor — GSSoC'25",
    description:
      "Contributed to TravelGrid with 5+ merged PRs, earning the GitHub Pull Shark badge. Active open source contributor.",
    links: [
      { label: "TravelGrid", url: "https://travel-grid.vercel.app/" },
    ],
    tags: ["Open Source", "GSSoC'25", "Pull Shark"],
  },
  {
    icon: Github,
    title: "400+ GitHub Contributions in 2025",
    description:
      "Made over 400 contributions across personal and open-source repositories on GitHub in 2025.",
    links: [
      { label: "GitHub Profile", url: "https://github.com/mayankgaur0405" },
    ],
    tags: ["GitHub", "Contributions", "Consistency"],
  },
  {
    icon: Code2,
    title: "600+ Problems on LeetCode",
    description:
      "Solved 600+ coding problems on LeetCode with a rating of 1450+. Ranked Top 8763 out of 22000+ in a national competitive programming contest.",
    links: [
      { label: "LeetCode Profile", url: "https://leetcode.com/u/mayankgaur_8/" },
    ],
    tags: ["DSA", "LeetCode", "Competitive Programming"],
  },
  {
    icon: Trophy,
    title: "3+ National-Level Hackathons",
    description:
      "Collaborated in multiple national-level hackathons including SIH 2025, SIH 2024, Finxthon by Q2, and DevOn.",
    links: [
      { label: "SIH 2025", url: "https://drive.google.com/file/d/12dk2IjjTAJEUCpENcFd0RHbEw0uUku65/view?usp=drivesdk" },
      { label: "SIH 2024", url: "https://drive.google.com/file/d/12dk2IjjTAJEUCpENcFd0RHbEw0uUku65/view?usp=drivesdk" },
      { label: "Finxthon", url: "https://drive.google.com/file/d/12We9JI6LXPLxd2kMeuv_6VnRuyzqz3JS/view?usp=drivesdk" },
      { label: "DevOn", url: "https://drive.google.com/file/d/18FqPaCqMwlZP-nURHSsmXf-RvotaTeAH/view?usp=sharing" },
    ],
    tags: ["SIH", "Hackathons", "Innovation"],
  },
];

export default function Articles() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="articles" ref={ref} className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-3">
            Achievements
          </p>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Things I've <span className="gradient-text">achieved</span>
          </h2>
        </motion.div>

        {/* Achievement cards */}
        <div className="grid gap-6">
          {ACHIEVEMENTS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className="group relative flex flex-col md:flex-row gap-6 p-6 md:p-8 rounded-2xl border border-border/50 bg-muted/10 hover:border-primary/30 hover:bg-muted/20 transition-all"
            >
              {/* Icon */}
              <div className="p-3 rounded-xl bg-primary/10 text-primary shrink-0 self-start group-hover:bg-primary/20 transition-colors">
                <item.icon size={24} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>

                {/* Tags + links */}
                <div className="flex flex-wrap items-center gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tag}
                    </span>
                  ))}
                  {item.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                      <ExternalLink size={10} />
                    </a>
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
