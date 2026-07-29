"use client";

import { motion } from "framer-motion";

const skills = [
  {
    category: "ML & GenAI",
    items: ["PyTorch", "LangChain", "LangGraph", "scikit-learn", "YOLOv8", "OpenCV", "Multi-Agent Systems", "RAG", "Guardrails & AI Safety", "Federated Learning", "Differential Privacy", "LLM Evaluation"]
  },
  {
    category: "Data & Analytics",
    items: ["SQL", "Snowflake", "PySpark", "Power BI", "Pandas", "NumPy", "Matplotlib", "Seaborn", "Statistical Analysis"]
  },
  {
    category: "Infrastructure & Tools",
    items: ["FastAPI", "Docker", "Kubernetes (K3s)", "AWS EC2", "GitHub Actions", "CI/CD", "PostgreSQL", "Redis", "ChromaDB", "FAISS", "Pinecone", "Streamlit"]
  },
  {
    category: "Languages",
    items: ["Python", "Java", "C++", "JavaScript", "TypeScript", "SQL", "Bash"]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 text-foreground flex items-center gap-4">
          <span className="text-accent font-mono text-xl">03.</span> Technical Skills
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skills.map((skillGroup, index) => (
          <motion.div
            key={skillGroup.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card/50 border border-card-border rounded-xl p-6 glow-hover transition-all"
          >
            <h3 className="text-lg font-bold text-foreground mb-4 border-b border-card-border pb-2">
              {skillGroup.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map(skill => (
                <span 
                  key={skill} 
                  className="text-sm font-medium bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1.5 rounded-full hover:bg-secondary/20 hover:border-secondary/40 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
