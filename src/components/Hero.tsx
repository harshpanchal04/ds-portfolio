"use client";

import { motion } from "framer-motion";
import { Download, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-[70vh] flex flex-col justify-center items-start pt-10 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-accent font-mono mb-4 text-sm md:text-base">
          Hi, my name is
        </p>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-2 text-foreground">
          Harsh Kumar Panchal.
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-muted mb-6">
          I build intelligent AI systems.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="max-w-2xl mb-10"
      >
        <p className="text-muted md:text-lg leading-relaxed">
          I'm a Data Science & AI Engineer (CS @ BITS Pilani) specializing in 
          Multi-Agent Systems, Production RAG, and scalable ML evaluation pipelines.
          I focus on building reliable, zero-hallucination models and robust data infrastructure.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-wrap gap-4 items-center"
      >
        <a
          href="/resume.pdf"
          target="_blank"
          className="flex items-center gap-2 bg-accent/10 text-accent border border-accent/50 px-6 py-3 rounded-md hover:bg-accent hover:text-background transition-all font-medium glow-hover"
        >
          <Download size={18} />
          View Resume
        </a>
        <Link href="https://github.com/harshpanchal04" target="_blank" className="p-3 text-muted hover:text-foreground transition-colors border border-card-border rounded-md hover:border-muted bg-card">
          <FaGithub size={20} />
        </Link>
        <Link href="https://linkedin.com/in/harshpancha1" target="_blank" className="p-3 text-muted hover:text-foreground transition-colors border border-card-border rounded-md hover:border-muted bg-card">
          <FaLinkedin size={20} />
        </Link>
        <Link href="mailto:harsh.23bcs10087@sst.scaler.com" className="p-3 text-muted hover:text-foreground transition-colors border border-card-border rounded-md hover:border-muted bg-card">
          <Mail size={20} />
        </Link>
      </motion.div>
    </section>
  );
}
