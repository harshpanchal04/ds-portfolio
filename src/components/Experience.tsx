"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "RagaAI Inc.",
    role: "Data Science Intern",
    date: "Feb 2025 - Aug 2025",
    description: [
      "Designed and owned end-to-end ML evaluation pipelines — benchmarked guardrail detection accuracy (hallucination, PII leakage, NSFW, custom rules) across healthcare and sports verticals using synthetic + real datasets; established reproducible statistical evaluation protocols from scratch.",
      "Shipped production integrations connecting Catalyst with 7 ML/AI frameworks (LangChain, LangGraph, CrewAI, Haystack, OpenAI Agents, SmolAgents, LlamaIndex); built full CI/CD test infrastructure with GitHub Actions monitoring on every PR.",
      "Diagnosed data loss in AgentNeo's trace pipeline: μs-precision execution records silently collapsed into second-resolution display; fixed the rendering logic, shipped evaluation timeline feature, improving system observability by 30%."
    ]
  },
  {
    company: "Piramal Capital & Housing Finance",
    role: "Big Data Intern (AI & Insights)",
    date: "Oct 2024 - Feb 2025",
    description: [
      "Engineered end-to-end data pipeline (WhatsApp -> Snowflake -> SQL transformations -> Power BI) delivering daily financial operational data to 3 management tiers on McKinsey-led Project Spurthi; automated reporting via Python, cutting manual effort ~20%.",
      "Built unified analytics dashboards with strategic visualizations that catalyzed a regional disbursement increase from ~₹800Cr to ~₹1200+Cr; optimized SQL aggregation across horizontal partitions for high-fidelity data feeds."
    ]
  },
  {
    company: "Urban Company",
    role: "Software Development Intern",
    date: "Apr 2024 - Sept 2024",
    description: [
      "Implemented computer vision pipelines for real-time AR interior visualization on Meta Quest 3 / Apple Vision Pro; independently diagnosed spatial anchoring instability and redesigned the algorithm, eliminating surface flickering."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-12 text-foreground flex items-center gap-4">
          <span className="text-accent font-mono text-xl">02.</span> Experience
        </h2>
      </motion.div>

      <div className="space-y-12">
        {experiences.map((exp, index) => (
          <motion.div
            key={exp.company}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-6 md:pl-8 border-l border-card-border"
          >
            <div className="absolute w-3 h-3 bg-accent rounded-full -left-[6.5px] top-2 glow-hover" />
            
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-foreground">
                  {exp.role} <span className="text-accent">@ {exp.company}</span>
                </h3>
              </div>
              <span className="text-sm font-mono text-muted mt-1 md:mt-0">
                {exp.date}
              </span>
            </div>
            
            <ul className="space-y-3">
              {exp.description.map((item, i) => (
                <li key={i} className="text-muted text-sm md:text-base leading-relaxed flex items-start gap-2">
                  <span className="text-accent mt-1.5">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
