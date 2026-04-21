"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";

const skillCategories = [
  { title: "Languages", items: skills.languages },
  { title: "Frameworks & Libraries", items: skills.frameworks },
  { title: "AI/ML", items: skills.ai_ml },
  { title: "Tools & DevOps", items: [...skills.tools, ...skills.databases] },
];

const keySkills = [
  { name: "Computer Vision", value: 92 },
  { name: "Deep Learning", value: 89 },
  { name: "Model Deployment", value: 84 },
  { name: "Full Stack Development", value: 80 },
];

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="mx-auto max-w-6xl">
        <h3 className="section-title">Tech Stack</h3>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card"
            >
              <h4 className="mb-4 text-lg font-semibold text-white">{category.title}</h4>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-indigo-400/30 bg-indigo-500/10 px-3 py-1 text-sm text-indigo-100 transition hover:shadow-[0_0_20px_rgba(99,102,241,0.35)]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="card mt-6"
        >
          <h4 className="mb-5 text-lg font-semibold text-white">Core Strengths</h4>
          <div className="space-y-4">
            {keySkills.map((skillItem, idx) => (
              <div key={skillItem.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-200">{skillItem.name}</span>
                  <span className="text-indigo-300">{skillItem.value}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skillItem.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
