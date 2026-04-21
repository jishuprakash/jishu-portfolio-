"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/lib/data";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const contactCards = [
    {
      label: "Email",
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: <FaEnvelope />,
    },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/jishuprakash",
      href: personalInfo.linkedin,
      icon: <FaLinkedin />,
    },
    {
      label: "GitHub",
      value: "github.com/jishuprakash",
      href: personalInfo.github,
      icon: <FaGithub />,
    },
  ];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`,
    );
    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section-padding pb-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="text-center"
        >
          <h3 className="section-title">Let&apos;s Work Together</h3>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Open to Computer Vision / ML internships and full-time roles
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {contactCards.map((card, idx) => (
            <motion.a
              key={card.label}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={card.href.startsWith("http") ? "noreferrer" : undefined}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="card group text-left transition hover:-translate-y-1 hover:shadow-[0_16px_38px_rgba(99,102,241,0.22)]"
            >
              <div className="text-xl text-indigo-300">{card.icon}</div>
              <p className="mt-3 text-sm text-slate-400">{card.label}</p>
              <p className="mt-1 text-sm text-slate-200 transition group-hover:text-white">
                {card.value}
              </p>
            </motion.a>
          ))}
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="card mx-auto mt-8 max-w-3xl"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <input
              type="text"
              placeholder="Name"
              value={form.name}
              onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
              required
              className="rounded-xl border border-white/15 bg-[#0f0f19] px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400/60"
            />
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
              required
              className="rounded-xl border border-white/15 bg-[#0f0f19] px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400/60"
            />
          </div>
          <textarea
            placeholder="Message"
            rows={5}
            value={form.message}
            onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
            required
            className="mt-4 w-full rounded-xl border border-white/15 bg-[#0f0f19] px-4 py-3 text-sm text-white outline-none transition focus:border-indigo-400/60"
          />
          <button type="submit" className="btn-primary mt-4 inline-flex">
            Send
          </button>
        </motion.form>
      </div>
    </section>
  );
}
