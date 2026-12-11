"use client";

import { useEffect, useState } from "react";
import { Menu, X, Code2 } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    links.forEach(([, href]) => {
      const el = document.getElementById(href.slice(1));
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#09090d]/85 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 text-xl font-bold">
          <Code2 className="text-purple-400" />
          <span>
            Vish<span className="text-purple-400">.</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map(([name, href]) => {
            const isActive = active === href.slice(1);
            return (
              <a
                key={name}
                href={href}
                className={`text-sm transition ${
                  isActive
                    ? "text-purple-400"
                    : "text-gray-400 hover:text-purple-400"
                }`}
              >
                {name}
              </a>
            );
          })}
        </div>

        <a
          href="#contact"
          className="hidden md:block px-5 py-2.5 rounded-full bg-purple-600 hover:bg-purple-500 transition text-sm"
        >
          Let&apos;s Talk
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white"
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#101016] border-t border-white/10 p-6 flex flex-col gap-5">
          {links.map(([name, href]) => (
            <a
              key={name}
              href={href}
              onClick={() => setOpen(false)}
              className={
                active === href.slice(1)
                  ? "text-purple-400"
                  : "text-gray-300 hover:text-purple-400"
              }
            >
              {name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
