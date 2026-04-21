"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { experience, personalInfo, projects } from "@/lib/data";

export default function About() {
  const stats = [
    { label: "Years Experience", value: "1+" },
    { label: "Projects", value: `${projects.length}+` },
    { label: "Internships", value: `${experience.length}+` },
    { label: "Status", value: "Final Year Student" },
  ];

  return (
    <section id="about" className="section-padding">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-r from-indigo-500 to-violet-500 opacity-60 blur-xl" />
            <div className="relative rounded-[2rem] bg-gradient-to-r from-indigo-500 to-violet-500 p-[2px]">
              <div className="overflow-hidden rounded-[calc(2rem-2px)] bg-[#0d0d14]">
                <Image
                  src="/profile-placeholder.svg"
                  alt="Jishu Prakash"
                  width={420}
                  height={420}
                  loading="lazy"
                  className="h-[320px] w-[320px] object-cover md:h-[380px] md:w-[380px]"
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h3 className="section-title">About Me</h3>
          <p className="mt-5 leading-8 text-slate-300">{personalInfo.bio}</p>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur"
              >
                <p className="text-lg font-semibold text-white">{item.value}</p>
                <p className="mt-1 text-xs text-slate-400">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
