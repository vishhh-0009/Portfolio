"use client";

import { motion } from "framer-motion";
import { Code2, Lightbulb, Rocket } from "lucide-react";
import Counter from "@/components/Counter";
import { projects } from "@/data/projects";
import { CGPA } from "@/data/education";

const qualities = [
  {
    icon: Code2,
    title: "I build things",
    text: "Responsive, user-friendly web apps, from the React interface to the API and database behind it.",
  },
  {
    icon: Lightbulb,
    title: "I enjoy hard problems",
    text: "Debt settlements, click analytics, forecasting models: I pick projects that make me think.",
  },
  {
    icon: Rocket,
    title: "I keep learning",
    text: "Every project, hackathon and bug teaches me something, and I like putting it into practice quickly.",
  },
];

const stats = [
  { label: "Projects built", value: projects.length, decimals: 0 },
  { label: "CGPA (7th sem)", value: CGPA, decimals: 2 },
  { label: "Hackathons", value: 3, decimals: 0 },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-[#0d0d13]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="section-label">GET TO KNOW ME</p>
          <h2 className="section-title">
            A little about <span className="gradient-text">me.</span>
          </h2>

          <p className="text-gray-400 leading-8 max-w-3xl mt-7">
            I&apos;m Vishakha, a final-year Computer Science Engineering student
            who loves turning ideas into things people can actually use. I
            started with frontend, grew into full-stack MERN development, and
            recently got curious about teaching models to forecast demand. I
            learn by building, and I like shipping what I build.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4 mt-12 max-w-2xl">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-card text-center"
              style={{ padding: 20 }}>
              <p className="text-3xl md:text-4xl font-bold gradient-text">
                <Counter to={stat.value} decimals={stat.decimals} />
              </p>
              <p className="text-gray-400 text-xs md:text-sm mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          {qualities.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                viewport={{ once: true }}
                className="glass-card"
              >
                <Icon className="text-purple-400 mb-5" size={30} />
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-gray-400 leading-7">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
