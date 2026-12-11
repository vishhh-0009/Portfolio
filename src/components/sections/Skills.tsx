"use client";

import { motion } from "framer-motion";
import { skillGroups as groups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-[#09090d]">
      <div className="max-w-7xl mx-auto">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2 className="section-title">
          My technical <span className="gradient-text">toolkit.</span>
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {groups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="glass-card"
            >
              <h3 className="text-xl font-semibold mb-7">{group.title}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
