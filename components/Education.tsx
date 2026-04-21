"use client";

import { motion } from "framer-motion";
import { FiBookOpen } from "react-icons/fi";
import { education } from "@/lib/data";

export default function Education() {
  return (
    <section id="education" className="section-padding">
      <div className="mx-auto max-w-4xl">
        <h3 className="section-title">Education</h3>
        {education.map((item, idx) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.08 }}
            className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-r from-indigo-500/15 via-slate-900/70 to-violet-500/15 p-6 backdrop-blur"
          >
            <div className="flex items-start gap-4">
              <div className="rounded-xl border border-white/15 bg-white/5 p-3 text-xl text-indigo-200">
                <FiBookOpen />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white">{item.degree}</h4>
                <p className="text-indigo-200">{item.institution}</p>
                <p className="mt-1 text-sm text-slate-400">{item.year}</p>
                <p className="mt-4 text-slate-300">{item.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
