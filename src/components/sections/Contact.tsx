"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { site } from "@/data/site";

type Row = {
  icon: React.ElementType;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
};

export default function Contact() {
  const rows: Row[] = [];

  if (site.email) {
    rows.push({
      icon: Mail,
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
    });
  }
  if (site.phone) {
    rows.push({
      icon: Phone,
      label: "Phone",
      value: site.phone,
      href: `tel:${site.phone.replace(/\s+/g, "")}`,
    });
  }
  if (site.linkedin) {
    rows.push({
      icon: FaLinkedin,
      label: "LinkedIn",
      value: site.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
      href: site.linkedin,
      external: true,
    });
  }
  rows.push({
    icon: FaGithub,
    label: "GitHub",
    value: site.github.replace(/^https?:\/\/(www\.)?/, ""),
    href: site.github,
    external: true,
  });
  if (site.location) {
    rows.push({
      icon: MapPin,
      label: "Location",
      value: site.location,
    });
  }

  const content = (row: Row) => {
    const Icon = row.icon;
    return (
      <>
        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
          <Icon size={20} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-widest text-gray-500">
            {row.label}
          </p>
          <p className="text-gray-200 mt-1 break-words">{row.value}</p>
        </div>
        {row.href && <ArrowUpRight size={18} className="text-gray-500" />}
      </>
    );
  };

  return (
    <section id="contact" className="section-padding bg-[#0d0d13]">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="section-label">GET IN TOUCH</p>

          <motion.h2
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title leading-tight"
          >
            Have an opening?
            <br />
            <span className="gradient-text">Let&apos;s talk.</span>
          </motion.h2>

          <p className="text-gray-400 leading-8 mt-7 max-w-md">
            I&apos;m looking for internships and entry-level software roles.
            If you think I could be a good fit, or you just want to talk tech,
            my inbox is open.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            {site.email && (
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-purple-600 hover:bg-purple-500 transition font-medium"
              >
                <Mail size={18} /> Say Hello
              </a>
            )}
            {site.resumeUrl && (
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gray-600 hover:border-purple-400 transition"
              >
                <Download size={17} /> Resume
              </a>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {rows.map((row, index) => {
            const className = "glass-card flex items-center gap-4";
            return (
              <motion.div
                key={row.label}
                initial={{ opacity: 0, x: 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                {row.href ? (
                  <a
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    className={className}
                    style={{ padding: 20 }}
                  >
                    {content(row)}
                  </a>
                ) : (
                  <div className={className} style={{ padding: 20 }}>{content(row)}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
