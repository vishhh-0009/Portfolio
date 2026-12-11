import type { Project } from "@/types";

export const projects: Project[] = [
  {
    name: "FairShare",
    type: "MERN Stack Application",
    category: "web",
    tagline: "Because \u201cwho owes whom?\u201d shouldn\u2019t need a calculator.",
    description:
      "A group expense manager for friends, trips and flatmates. Add shared expenses, split the costs and see exactly who needs to settle up with whom, without the awkward maths.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    live: "https://fair-share-flame-three.vercel.app",
    github: "https://github.com/vishhh-0009/FairShare",
  },
  {
    name: "LinkLens",
    type: "Full Stack Web Application",
    category: "web",
    tagline: "Every click tells a story.",
    description:
      "Turn long links into short, trackable ones. LinkLens creates custom short URLs with QR codes, then tracks the clicks and shows them on clean analytics dashboards.",
    stack: ["React", "Node.js", "MySQL", "Chart.js"],
    live: "https://link-lens-three.vercel.app",
    github: "https://github.com/vishhh-0009/LinkLens",
  },
  {
    name: "Vish IDE",
    type: "Developer Tool",
    category: "web",
    tagline: "Open a tab. Start coding.",
    description:
      "A browser-based coding playground built on the Monaco Editor (the editor that powers VS Code), with multiple language support and code execution interfaces.",
    stack: ["React", "Vite", "Tailwind CSS", "Monaco"],
    live: "https://vish-ide-build-run-download.vercel.app",
    github: "https://github.com/vishhh-0009/Vish-IDE-Build-Run-Download",
  },
  {
    name: "Demand Forecasting",
    type: "Machine Learning Project",
    category: "ml",
    tagline: "Teaching an LSTM to predict what comes next.",
    description:
      "An LSTM-based forecasting app that learns patterns from historical demand data and serves its predictions through an interactive Streamlit interface.",
    stack: ["Python", "TensorFlow", "Pandas", "Streamlit"],
    github: "https://github.com/vishhh-0009/AI-Driven-Demand-Forecasting-System",
  },
];
