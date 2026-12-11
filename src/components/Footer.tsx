import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#09090d] border-t border-white/10 px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Vishakha Ahirwar. All rights reserved.
        </p>

        <p className="text-gray-500 text-sm">
          Built with Next.js, TypeScript &amp; Tailwind CSS.
        </p>

        <a
          href="#home"
          aria-label="Back to top"
          className="p-3 rounded-full border border-white/10 text-purple-400 hover:bg-purple-500/10 transition"
        >
          <ArrowUp size={18} />
        </a>
      </div>
    </footer>
  );
}
