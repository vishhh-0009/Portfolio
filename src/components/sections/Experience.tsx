"use client";

import { motion } from "framer-motion";
import { GraduationCap, School, Award, Trophy, Sparkles } from "lucide-react";
import { education } from "@/data/education";

const educationIcons = [GraduationCap, School, School];

const achievements = [
  {
    icon: Award,
    title: "NCC \u2018B\u2019 & \u2018C\u2019 Certificates",
    subtitle: "National Cadet Corps",
  },
  {
    icon: Trophy,
    title: "Smart India Hackathon 2024",
    subtitle: "Team participation",
  },
  {
    icon: Sparkles,
    title: "Adobe University Hackathon & Cognizant Technoverse",
    subtitle: "2026",
  },
];

export default function Experience() {
  return (
    <section id="education" className="section-padding bg-[#09090d]">
      <div className="max-w-7xl mx-auto">
        <p className="section-label">MY JOURNEY</p>
        <h2 className="section-title">
          Education &amp; <span className="gradient-text">milestones.</span>
        </h2>

        <div className="grid lg:grid-cols-2 gap-14 lg:gap-16 mt-14">
          {/* Education timeline */}
          <div className="relative border-l border-purple-500/30 pl-8 md:pl-10 space-y-8">
            {education.map((item, index) => {
              const Icon = educationIcons[index] ?? School;
              return (
                <motion.div
                  key={item.level}
                  initial={{ opacity: 0, x: -25 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.12 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <span className="absolute -left-[3.15rem] md:-left-[3.65rem] top-6 flex h-9 w-9 items-center justify-center rounded-full bg-[#09090d] border border-purple-500/50">
                    <Icon className="text-purple-400" size={17} />
                  </span>

                  <div className="glass-card">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <h3 className="font-semibold text-lg">{item.level}</h3>
                      <span className="rounded-full bg-purple-500/15 border border-purple-400/30 px-3 py-1 text-sm text-purple-300">
                        {item.score}
                      </span>
                    </div>
                    <p className="text-gray-400 mt-2">{item.institution}</p>
                    {(item.period || item.note) && (
                      <p className="text-purple-400 text-sm mt-2">
                        {[item.period, item.note]
                          .filter(Boolean)
                          .join(" \u00b7 ")}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Achievements */}
          <div>
            <h3 className="text-2xl font-semibold">Beyond the classroom</h3>
            <div className="space-y-5 mt-8">
              {achievements.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.12 }}
                    viewport={{ once: true }}
                    className="glass-card flex items-center gap-5"
                    style={{ padding: 24 }}
                  >
                    <div className="p-3 bg-purple-500/10 rounded-xl shrink-0">
                      <Icon className="text-purple-400" size={25} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">{item.title}</h4>
                      <p className="text-purple-400 text-sm mt-1">
                        {item.subtitle}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
