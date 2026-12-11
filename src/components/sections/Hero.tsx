"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { site } from "@/data/site";
import TypingText from "@/components/TypingText";

const phrases = [
  "full-stack web apps.",
  "clean, responsive interfaces.",
  "ML models that predict things.",
  "ideas you can actually click on.",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen bg-[#09090d] text-white flex items-center px-6 md:px-16 lg:px-24 pt-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 h-[28rem] w-[28rem] rounded-full bg-purple-500/15 blur-3xl animate-float-slow"
      />

      <div className="relative max-w-7xl mx-auto w-full grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-gray-300">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
            </span>
            Open to internships &amp; entry-level roles
          </div>

          <p className="text-purple-400 tracking-[0.3em] uppercase text-sm mt-8 mb-5">
            Hello, I&apos;m
          </p>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Vishakha
            <span className="block text-purple-400 mt-2">Ahirwar.</span>
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-300 mt-7 min-h-[2.5rem]">
            I build <TypingText phrases={phrases} />
          </h2>

          <p className="text-gray-400 leading-8 mt-6 max-w-xl">
            Final-year Computer Science student who loves the moment an idea
            turns into something real. From MERN apps to LSTM forecasting, I
            learn by building and ship what I build.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projects"
              className="bg-purple-600 hover:bg-purple-500 px-7 py-3 rounded-full font-medium transition"
            >
              Explore My Work
            </a>

            {site.resumeUrl && (
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-gray-600 hover:border-purple-400 px-7 py-3 rounded-full flex items-center gap-2 transition"
              >
                <Download size={17} />
                Resume
              </a>
            )}
          </div>

          <div className="flex gap-6 mt-9">
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <FaGithub size={25} />
            </a>

            {site.linkedin && (
              <a
                href={site.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-purple-400 transition"
              >
                <FaLinkedin size={25} />
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative w-72 h-80 md:w-96 md:h-[430px] rounded-[45%] overflow-hidden border-2 border-purple-500/50 shadow-[0_0_70px_rgba(245,162,74,0.18)]">
            <Image
              src="/images/profile.jpg"
              alt="Vishakha Ahirwar"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 288px, 384px"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
