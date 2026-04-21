import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { personalInfo } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 md:flex-row md:px-10">
        <p>Designed &amp; Built by Jishu Prakash</p>
        <div className="flex items-center gap-4 text-lg">
          <a href={personalInfo.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub className="transition hover:text-white" />
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin className="transition hover:text-white" />
          </a>
        </div>
        <p>© 2025</p>
      </div>
    </footer>
  );
}
