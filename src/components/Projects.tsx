"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import Link from "next/link";

const projects = [
  {
    title: "AskMyDoc: Production RAG",
    description: "Deployed end-to-end RAG system with parent-child dual-chunking and LLM-as-a-Judge faithfulness evaluation. Unified L2->cosine score normalization with three-tier confidence classification.",
    tags: ["Python", "FastAPI", "LangChain", "ChromaDB", "Pinecone", "Groq", "HuggingFace"],
    demoLink: "https://github.com/harshpanchal04/AskMyDoc",
    githubLink: "https://github.com/harshpanchal04/AskMyDoc",
    colSpan: "md:col-span-2",
  },
  {
    title: "TrustLoop",
    description: "Multi-Agent Compliance Pipeline achieving 0% hallucination escape rate. 4-agent LangGraph state machine with TF-IDF + cosine similarity retrieval.",
    tags: ["Python", "LangGraph", "scikit-learn", "OpenAI", "Streamlit"],
    demoLink: "https://github.com/harshpanchal04/TrustLoop",
    githubLink: "https://github.com/harshpanchal04/TrustLoop",
    colSpan: "md:col-span-1",
  },
  {
    title: "hls-player",
    description: "Android HLS player that measures its own playback. Through a token-bucket proxy written for the project, ABR settled on the best-fitting rendition at 3 and 6 Mbps with 0 rebuffers in 15 runs; median first frame 1.5 to 1.8 s at those caps.",
    tags: ["Kotlin", "Jetpack Compose", "Media3 ExoPlayer", "Go", "GitHub Actions"],
    demoLink: "",
    githubLink: "https://github.com/harshpanchal04/hls-player",
    colSpan: "md:col-span-2",
  },
  {
    title: "Org Reasoning Engine",
    description: "Novel ML: learning without fine-tuning. Zero-weight-update Episodic Memory Learning Loop compiled into LearningEvents stored in FAISS.",
    tags: ["Python", "LangGraph", "FAISS", "BM25", "HuggingFace"],
    demoLink: "https://github.com/harshpanchal04/Organizational-Reasoning-Engine",
    githubLink: "https://github.com/harshpanchal04/Organizational-Reasoning-Engine",
    colSpan: "md:col-span-1",
  },
  {
    title: "FedNet",
    description: "Async Federated Learning orchestrator from first principles: decoupled global model aggregation from edge training. Implemented tunable Gaussian noise (ε-DP).",
    tags: ["PyTorch", "FastAPI", "WebSockets", "Diff Privacy"],
    demoLink: "https://github.com/harshpanchal04/Federated-Net-",
    githubLink: "https://github.com/harshpanchal04/Federated-Net-",
    colSpan: "md:col-span-3",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-8 text-foreground flex items-center gap-4">
          <span className="text-accent font-mono text-xl">01.</span> Featured Projects
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`bg-card border border-card-border rounded-xl p-6 flex flex-col justify-between group transition-all glow-hover ${project.colSpan}`}
          >
            <div>
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <div className="flex gap-3">
                  {project.githubLink && (
                    <Link href={project.githubLink} target="_blank" className="text-muted hover:text-accent transition-colors">
                      <FaGithub size={20} />
                    </Link>
                  )}
                  {project.demoLink && (
                    <Link href={project.demoLink} target="_blank" className="text-muted hover:text-accent transition-colors">
                      <ExternalLink size={20} />
                    </Link>
                  )}
                </div>
              </div>
              <p className="text-muted mb-6 text-sm md:text-base leading-relaxed">
                {project.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs font-mono text-secondary bg-secondary/10 px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
