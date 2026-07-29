"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Link from "next/link";

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="py-10 mt-20 border-t border-card-border flex flex-col items-center justify-center text-center"
    >
      <div className="flex gap-6 mb-6">
        <Link href="https://github.com/harshpanchal04" target="_blank" className="text-muted hover:text-accent transition-colors">
          <FaGithub size={24} />
        </Link>
        <Link href="https://linkedin.com/in/harshpancha1" target="_blank" className="text-muted hover:text-accent transition-colors">
          <FaLinkedin size={24} />
        </Link>
        <Link href="mailto:harsh.23bcs10087@sst.scaler.com" className="text-muted hover:text-accent transition-colors">
          <Mail size={24} />
        </Link>
      </div>
      <p className="text-muted text-sm font-mono">
        Designed & Built by Harsh Kumar Panchal
      </p>
      <p className="text-muted/60 text-xs mt-2">
        Data Science & AI Engineer
      </p>
    </motion.footer>
  );
}
