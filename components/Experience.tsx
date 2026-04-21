"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="mx-auto max-w-5xl">
        <h3 className="section-title">Experience</h3>
        <div className="relative mt-10">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-indigo-500 to-violet-500 md:block"
          />

          <div className="space-y-8">
            {experience.map((item, idx) => (
              <motion.div
                key={`${item.company}-${item.role}`}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.08 }}
                className="relative grid items-start gap-4 md:grid-cols-2"
              >
                <div className={idx % 2 === 0 ? "md:pr-10" : "md:col-start-2 md:pl-10"}>
                  <div className="card">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-lg font-semibold text-white">{item.company}</h4>
                      <span className="text-sm text-indigo-300">{item.duration}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-200">{item.role}</p>
                    <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="absolute left-1/2 top-8 z-10 hidden h-4 w-4 -translate-x-1/2 rounded-full border-2 border-indigo-300 bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.8)] md:block"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
