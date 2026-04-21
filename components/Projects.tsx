"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { personalInfo, projects } from "@/lib/data";

type FilterType = "All" | "AI/ML" | "Web Dev";

const filters: FilterType[] = ["All", "AI/ML", "Web Dev"];

function projectCategory(tags: string[]): Exclude<FilterType, "All"> {
  const aiKeywords = [
    "pytorch",
    "tensorflow",
    "opencv",
    "cnn",
    "transformer",
    "yolo",
    "ml",
    "ai",
    "computer vision",
  ];
  const normalized = tags.join(" ").toLowerCase();
  return aiKeywords.some((keyword) => normalized.includes(keyword)) ? "AI/ML" : "Web Dev";
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterType>("All");

  const filteredProjects = useMemo(() => {
    if (activeFilter === "All") {
      return projects;
    }
    return projects.filter((project) => projectCategory(project.tags) === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <h3 className="section-title">Featured Projects</h3>

        <div className="mt-6 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                activeFilter === filter
                  ? "border-indigo-400/70 bg-indigo-500/20 text-indigo-200"
                  : "border-white/15 bg-white/5 text-slate-300 hover:border-indigo-400/40"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_45px_rgba(99,102,241,0.24)]"
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-500 to-violet-500" />
              <h4 className="text-xl font-semibold text-white">{project.title}</h4>
              <p className="mt-4 flex-1 text-sm leading-7 text-slate-300">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-xs text-indigo-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex gap-4 text-sm">
                <a href={project.github} target="_blank" rel="noreferrer" className="link-inline">
                  <FiGithub /> Code
                </a>
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer" className="link-inline">
                    <FiExternalLink /> Live
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-slate-500">
                    <FiExternalLink /> Demo Soon
                  </span>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <FiGithub />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
