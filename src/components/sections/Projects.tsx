"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects } from "@/data/projects";

const filters = [
  { label: "All", value: "all" },
  { label: "Full Stack", value: "web" },
  { label: "Machine Learning", value: "ml" },
] as const;

function handleMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
}

export default function Projects() {
  const [filter, setFilter] = useState<"all" | "web" | "ml">("all");
  const visible = projects.filter(
    (p) => filter === "all" || p.category === filter,
  );

  return (
    <section id="projects" className="section-padding bg-[#0d0d13]">
      <div className="max-w-7xl mx-auto">
        <p className="section-label">SOME THINGS I&apos;VE BUILT</p>
        <h2 className="section-title">
          Featured <span className="gradient-text">projects.</span>
        </h2>

        <div className="flex flex-wrap gap-3 mt-10">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-5 py-2 text-sm border transition ${
                filter === f.value
                  ? "bg-purple-600 border-purple-600 text-white"
                  : "border-white/15 text-gray-400 hover:border-purple-400 hover:text-white"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          {visible.map((project, index) => (
            <motion.article
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              onMouseMove={handleMove}
              className="glass-card spotlight group"
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-4xl font-bold text-purple-400/40">
                  {String(projects.indexOf(project) + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-purple-300 border border-purple-400/30 rounded-full px-3 py-1">
                  {project.type}
                </span>
              </div>

              <h3 className="text-2xl font-bold group-hover:text-purple-400 transition">
                {project.name}
              </h3>

              <p className="text-purple-300 italic mt-2">{project.tagline}</p>

              <p className="text-gray-400 leading-7 mt-4">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-6">
                {project.stack.map((item) => (
                  <span key={item} className="skill-pill">
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex gap-5 mt-8">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm flex items-center gap-2 text-purple-400 hover:text-white"
                  >
                    Live Demo <ExternalLink size={16} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm flex items-center gap-2 text-gray-400 hover:text-white"
                  >
                    GitHub <FaGithub size={16} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
