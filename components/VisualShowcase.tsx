"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useMemo, useState } from "react";
import { TerminalTab } from "./Terminal";

interface VisualShowcaseProps {
  activeTab: TerminalTab;
  onChangeTab: (tab: TerminalTab) => void;
}

const projectData = [
  {
    id: 1,
    name: "Social Tools by za",
    status: "LIVE",
    description: "Web platform multimedia & social media tools automation.",
    tech: ["Next.js", "Tailwind", "API Integration"],
    url: "https://social-tools-by-za.vercel.app/",
  },
  {
    id: 2,
    name: "Aplikasi Perhitungan RAB",
    status: "DASHBOARD",
    description: "Dashboard web untuk manajemen dan perhitungan Rencana Anggaran Biaya (RAB) bangunan secara otomatis.",
    tech: ["React", "Dashboard", "Financial Tool"],
    url: "https://deny-rab.vercel.app/dashboard",
  },
  {
    id: 3,
    name: "Indonesian Social Media Toxicity Dataset",
    status: "DATASET",
    description: "Dataset analisis sentimen dan toksisitas media sosial Indonesia skala besar di platform Kaggle.",
    tech: ["Data Science", "Python", "Machine Learning"],
    url: "https://www.kaggle.com/datasets/yukikatherina/indonesian-social-media-toxicity-dataset",
  },
];

const contactLinks = [
  { label: "SOURCE_CONTROL", name: "GitHub", url: "https://github.com/Alif1232-Al", color: "from-[#171515]" },
  { label: "PRO_NETWORK", name: "LinkedIn", url: "https://www.linkedin.com/in/alif-afriza-973b612a5/", color: "from-[#0A66C2]" },
  { label: "VISUAL_FEED", name: "Instagram", url: "https://www.instagram.com/popify_dev/", color: "from-[#E4405F]" },
  { label: "IM_PROTOCOL", name: "+62 851-7782-4235", url: "https://wa.me/6285177824235", color: "from-[#25D366]" },
  { label: "DATA_MODELS", name: "Kaggle", url: "https://www.kaggle.com/yukikatherina", color: "from-[#20BEFF]" },
  { label: "MAIL_AGENT", name: "yukikatherina@gmail.com", url: "mailto:yukikatherina@gmail.com", color: "from-[#DB4437]" },
];

export default function VisualShowcase({ activeTab, onChangeTab }: VisualShowcaseProps) {
  const [previewBlocked, setPreviewBlocked] = useState<number[]>([]);
  const tabs: TerminalTab[] = ["projects", "skills", "access_logs", "contact"];

  const barHeights = useMemo(
    () => Array.from({ length: 12 }, () => Math.random() * 100),
    []
  );

  const handlePreviewError = (projectId: number) => {
    setPreviewBlocked((current) => (current.includes(projectId) ? current : [...current, projectId]));
  };

  const isPreviewBlocked = (projectId: number) => previewBlocked.includes(projectId);

  return (
    <div className="h-full overflow-hidden flex flex-col rounded-3xl border border-outline-variant/20 bg-surface-container shadow-[0_0_15px_rgba(6,182,212,0.15)]">
      {/* Profile Header */}
      <div className="px-4 md:px-6 pt-4 pb-2 flex flex-col gap-4 border-b border-outline-variant/10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-start sm:gap-6 w-full min-w-0">
          <div className="flex-shrink-0 w-14 h-14 rounded-full border-2 border-primary p-0.5 overflow-hidden shadow-[0_0_20px_rgba(0,240,255,0.12)]">
            <Image
              src="/alif_profile.png"
              alt="Profile photo of Alif Afriza"
              width={56}
              height={56}
              priority
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="min-w-0">
            <div className="text-lg font-headline-md text-on-surface truncate">Alif Afriza</div>
            <div className="text-[10px] sm:text-xs font-code-sm text-on-surface-variant truncate">
              Mahasiswa Semester 6 Teknik Informatika <span className="text-emerald-400 ml-2 text-[12px] font-semibold">[ cyber security intern ]</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-2 items-center">
              <a
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary transition hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
              >
                <span className="material-symbols-outlined text-sm">visibility</span>
                View CV
              </a>
              <a
                href="/Alif_Afriza_CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full bg-surface-container-high px-3 py-1 text-[11px] font-semibold text-on-surface transition hover:bg-surface-variant focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Download PDF
              </a>
            </div>
          </div>
        </div>
        <div className="rounded-full bg-surface-container-high px-3 py-1 text-[10px] uppercase tracking-[0.25em] text-on-surface-variant shadow-[0_0_16px_rgba(0,240,255,0.06)]">
          Portfolio OS v1.0
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-6 space-y-6">
        {activeTab === "projects" && (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="border-b border-outline-variant/20 pb-4">
              <h2 className="text-code-sm text-secondary-fixed-dim font-bold">{`ACTIVE_DEPLOYMENTS // ${projectData.length}`}</h2>
              <p className="text-xs text-on-surface-variant mt-1">All projects in production or beta stage</p>
            </div>

            {projectData.map((project) => (
              <a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-3xl border border-outline-variant/30 bg-surface-container-high p-4 transition duration-300 hover:border-primary/50 hover:shadow-[0_0_28px_rgba(0,240,255,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-headline-md text-primary font-mono">{project.name}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="h-2 w-2 rounded-full bg-secondary-fixed-dim animate-pulse" />
                      <span className="text-xs font-code-sm text-secondary-fixed-dim uppercase font-mono">{project.status}</span>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/6 text-xs text-primary font-semibold hover:shadow-[0_6px_18px_rgba(0,240,255,0.12)]">View</span>
                </div>

                <p className="text-sm text-on-surface-variant mb-4 font-mono text-xs">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full border border-outline-variant/40 bg-surface/40 text-[11px] text-on-surface-variant hover:text-primary hover:border-primary/50 transition-all duration-200"
                    >
                      [ {t} ]
                    </span>
                  ))}
                </div>

                <div className="mt-4 rounded-3xl border border-outline-variant/20 bg-surface relative overflow-hidden group/img">
                  {project.id === 3 ? (
                    <div className="w-full h-[200px] rounded-lg border border-zinc-800 bg-zinc-900 p-4 flex flex-col items-center justify-center text-center gap-3">
                      <span className="material-symbols-outlined text-amber-400 text-3xl">terminal</span>
                      <p className="text-sm font-semibold text-amber-400">[ SECURITY NOTICE: Live embedding restricted by Kaggle ]</p>
                      <p className="text-xs text-zinc-400">Click &apos;View&apos; on the top right to explore the full dataset directly on Kaggle.</p>
                    </div>
                  ) : !isPreviewBlocked(project.id) ? (
                    <div className="relative w-full h-[200px] rounded-lg overflow-hidden bg-zinc-950">
                      <iframe
                        title={`Live preview of ${project.name} project`}
                        src={project.url}
                        loading="lazy"
                        sandbox="allow-same-origin allow-scripts allow-forms"
                        className="w-full h-full border-none rounded-lg bg-zinc-950"
                        onError={() => handlePreviewError(project.id)}
                      />
                      <div className="absolute inset-0 bg-transparent" />
                    </div>
                  ) : (
                    <div className="relative w-full h-[200px] rounded-lg border border-outline-variant/20 bg-zinc-950 p-4 flex flex-col items-center justify-center text-center gap-3">
                      <span className="material-symbols-outlined text-primary text-3xl">terminal</span>
                      <p className="text-xs text-on-surface-variant uppercase tracking-[0.2em]">Live Preview Secured</p>
                      <p className="text-sm text-on-surface">Click View to Open</p>
                    </div>
                  )}
                </div>
              </a>
            ))}
          </motion.div>
        )}

        {activeTab === "skills" && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="border-b border-outline-variant/20 pb-4">
              <h2 className="text-code-sm text-secondary font-bold">TECH_STACK // PROFICIENCY</h2>
              <p className="text-xs text-on-surface-variant mt-1">6th Semester Teknik Informatika</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {["[ react ]", "[ tailwind ]", "[ typescript ]", "[ nodejs ]", "[ postgresql ]", "[ docker ]"].map((tech) => (
                <div
                  key={tech}
                  className="p-4 rounded-3xl border border-outline-variant/20 bg-surface text-center hover:bg-surface-variant hover:border-primary/40 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="text-xs font-code-sm text-on-surface-variant">{tech}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-outline-variant/20 pt-5 space-y-4">
              <h3 className="text-code-sm text-primary font-semibold">ANALYTICS // PYTHON_DATA_SCIENCE</h3>

              <div className="space-y-3">
                {[
                  { name: "Python", percent: 90 },
                  { name: "Next.js", percent: 80 },
                  { name: "Flutter", percent: 70 },
                ].map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-2 text-xs">
                      <span className="text-on-surface-variant">{skill.name}</span>
                      <span className="text-primary font-semibold">{skill.percent}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-surface-container-low overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary transition-all duration-500"
                        style={{ width: `${skill.percent}%` }}
                        role="progressbar"
                        aria-valuenow={skill.percent}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-high p-5">
              <h3 className="font-headline-md text-primary mb-3 text-sm">SYSTEM_ARCH</h3>
              <p className="text-xs leading-relaxed text-on-surface-variant">
                Developing scalable applications with security-first mindset. Currently exploring intersection of deep learning and threat detection.
              </p>
            </div>
          </motion.div>
        )}

        {activeTab === "access_logs" && (
          <motion.div
            key="access_logs"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="border-b border-outline-variant/20 pb-4 flex items-center justify-between">
              <div>
                <h2 className="text-code-sm text-primary font-bold">SYSTEM_STATUS</h2>
                <p className="text-xs text-on-surface-variant mt-1">Live monitoring active</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-secondary-fixed-dim animate-pulse" />
                <span className="text-xs text-secondary-fixed-dim font-code-sm">LIVE</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "AI Token Usage", value: "0%", status: "optimal" },
                { label: "API Status", value: "Operational", status: "live" },
                { label: "Build Status", value: "Stable", status: "success" },
                { label: "Cache Warm", value: "100%", status: "optimal" },
              ].map((item) => (
                <div key={item.label} className="rounded-3xl border border-outline-variant/20 bg-surface-container-high p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(0,240,255,0.1)]">
                  <p className="text-xs text-on-surface-variant font-code-sm">{item.label}</p>
                  <p className="text-lg font-headline-md text-primary mt-2">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-high p-5">
              <h3 className="text-code-sm text-on-surface-variant font-semibold mb-3">TRAFFIC_ACTIVITY // 24H</h3>
              <div className="flex items-end gap-1 h-24 justify-center">
                {barHeights.map((height, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-primary/20 rounded-t-lg hover:bg-primary/40 transition"
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-outline-variant/20 bg-surface p-4">
              <div className="flex items-center gap-3 mb-3">
                <span className="material-symbols-outlined text-primary text-lg">public</span>
                <span className="text-xs font-code-sm text-on-surface-variant uppercase">Global Access Logs</span>
              </div>
              <p className="text-xs text-on-surface-variant">Singapore-01 Node | Latency: 42ms | Status: Operational</p>
            </div>
          </motion.div>
        )}

        {activeTab === "contact" && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-5"
          >
            <div className="border-b border-outline-variant/20 pb-4">
              <h2 className="text-code-sm text-primary font-bold">COMM_CHANNELS // SECURE</h2>
              <p className="text-xs text-on-surface-variant mt-1">Select protocol to establish communication</p>
            </div>

            <div className="space-y-3">
              {contactLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5 rounded-3xl border border-outline-variant/30 bg-surface-container-high hover:border-primary/50 hover:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-3xl bg-gradient-to-br ${link.color} to-transparent opacity-20 flex items-center justify-center`}>
                      <span className="material-symbols-outlined text-sm text-primary">link</span>
                    </div>
                    <div>
                      <p className="text-xs font-code-sm text-on-surface-variant uppercase">{link.label}</p>
                      <p className="text-primary font-headline-md mt-1">{link.name}</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition">
                    arrow_forward
                  </span>
                </a>
              ))}
            </div>

            <div className="rounded-3xl border border-outline-variant/20 bg-surface-container-high p-5 mt-4 shadow-[0_0_18px_rgba(0,240,255,0.08)]">
              <div className="flex items-center gap-2 mb-2">
                <span className="h-2 w-2 rounded-full bg-secondary-fixed-dim animate-pulse" />
                <span className="text-xs uppercase tracking-[0.3em] text-secondary-fixed-dim font-medium">Resume quick view</span>
              </div>
              <div className="rounded-3xl border border-outline-variant/20 bg-surface p-4">
                <p className="text-[11px] text-on-surface-variant uppercase tracking-[0.25em] mb-2">MAHASISWA SEMESTER 6</p>
                <p className="text-sm font-semibold text-primary mb-3">Teknik Informatika • Cybersecurity • Data Science</p>
                <ul className="space-y-2 text-xs text-on-surface-variant">
                  <li>• Pendidikan: Semester 6, Teknik Informatika</li>
                  <li>• Fokus: Keamanan siber, machine learning, aplikasi web</li>
                  <li>• Tools: Next.js, Tailwind, Python, Docker, PostgreSQL</li>
                  <li>• Pengalaman: Proyek web real-time, dashboard, data dataset</li>
                </ul>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href="/resume"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[11px] font-semibold text-surface transition hover:bg-primary/90"
                >
                  <span className="material-symbols-outlined text-sm">description</span>
                  Open Full CV
                </a>
                <a
                  href="/Alif_Afriza_CV.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-outline-variant/20 bg-surface-container-high px-4 py-2 text-[11px] font-semibold text-on-surface transition hover:border-primary/50"
                >
                  <span className="material-symbols-outlined text-sm">archive</span>
                  Download PDF
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
