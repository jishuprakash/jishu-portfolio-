"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiArrowDown } from "react-icons/fi";
import { personalInfo } from "@/lib/data";

const roles = ["Computer Vision Engineer", "ML Developer", "AI Enthusiast"];

const container: Variants = {
  hidden: { opacity: 0, x: -30 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const child: Variants = {
  hidden: { opacity: 0, x: -24 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55 },
  },
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const isComplete = displayText === currentRole;
    const isEmpty = displayText.length === 0;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && !isComplete) {
          setDisplayText(currentRole.slice(0, displayText.length + 1));
          return;
        }

        if (!isDeleting && isComplete) {
          setIsDeleting(true);
          return;
        }

        if (isDeleting && !isEmpty) {
          setDisplayText(currentRole.slice(0, displayText.length - 1));
          return;
        }

        if (isDeleting && isEmpty) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      },
      isDeleting ? 55 : isComplete ? 1200 : 100,
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex]);

  return (
    <section
      id="home"
      className="section-padding relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-50">
        <div className="absolute left-10 top-24 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
        <div className="absolute bottom-16 right-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(99,102,241,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.08)_1px,transparent_1px)] bg-[size:36px_36px]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-2xl"
        >
          <motion.p
            variants={child}
            className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-medium text-emerald-300 md:text-sm"
          >
            Available for Internship / Full-time
          </motion.p>

          <motion.h1 variants={child} className="mt-6 text-4xl font-bold text-white md:text-6xl">
            Hi, I&apos;m {personalInfo.name}
          </motion.h1>

          <motion.h2
            variants={child}
            className="mt-4 min-h-10 text-2xl font-semibold text-indigo-300 md:text-3xl"
          >
            {displayText}
            <span className="ml-1 animate-pulse text-violet-300">|</span>
          </motion.h2>

          <motion.p variants={child} className="mt-6 max-w-xl leading-8 text-slate-300">
            {personalInfo.bio}
          </motion.p>

          <motion.div variants={child} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>
            <a
              href={personalInfo.resumeLink}
              className="rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition hover:border-indigo-400"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div variants={child} className="mt-8 flex gap-5 text-2xl text-slate-400">
            <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FaGithub className="transition hover:text-white" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="transition hover:text-white" />
            </a>
            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <FaEnvelope className="transition hover:text-white" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mx-auto flex justify-center"
        >
          <div className="relative">
            <div className="absolute -inset-5 rounded-full bg-gradient-to-r from-indigo-500/30 to-violet-500/30 blur-2xl" />
            <div className="relative h-72 w-72 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 p-[3px] md:h-80 md:w-80">
              <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0a0a0f]">
                <div className="h-48 w-48 rounded-full border border-white/20 bg-[radial-gradient(circle_at_40%_30%,rgba(99,102,241,0.45),rgba(10,10,15,0.9))] md:h-56 md:w-56" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-2 text-sm text-slate-400"
      >
        Scroll
        <FiArrowDown className="animate-bounce" />
      </motion.a>
    </section>
  );
}
