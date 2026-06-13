"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

const Terminal = dynamic(() => import("../components/Terminal"), {
  loading: () => <div className="h-full bg-surface-container-lowest animate-pulse" />,
  ssr: false,
});

const VisualShowcase = dynamic(() => import("../components/VisualShowcase"), {
  loading: () => <div className="h-full bg-surface-container animate-pulse rounded-3xl" />,
  ssr: false,
});

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<
    "projects" | "skills" | "access_logs" | "contact"
  >("projects");

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-on-surface font-body-md pb-24">
      <a
        href="#terminal-input"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-primary focus:text-surface focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
      >
        Skip to terminal
      </a>
      <div className="fixed inset-x-0 top-0 z-50 bg-surface/90 backdrop-blur-xl border-b border-outline-variant/30 shadow-[0_0_18px_rgba(0,240,255,0.12)]">
        <div className="mx-auto flex items-center justify-between max-w-container-max px-4 md:px-6 py-3">
          <div className="text-sm lg:text-headline-md font-headline-md text-primary tracking-tighter">
            ROOT@PORTFOLIO:~#
          </div>
          <nav className="hidden lg:flex flex-wrap justify-center items-center gap-2 flex-1" aria-label="Primary navigation">
            {(["projects", "skills", "access_logs", "contact"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                aria-current={activeTab === tab ? "page" : undefined}
                aria-label={tab.replaceAll("_", " ")}
                className={`px-3 py-1 rounded-full text-[10px] sm:text-xs font-code-sm transition-all duration-200 flex items-center gap-2 ${
                  activeTab === tab
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_6px_24px_rgba(0,240,255,0.08)]"
                    : "text-on-surface-variant hover:bg-surface-variant/50"
                } focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2`}
              >
                [ {tab.replaceAll("_", " ")} ]
              </button>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3 text-on-surface-variant" aria-hidden="true">
            <span className="material-symbols-outlined text-primary-fixed-dim">terminal</span>
            <span className="material-symbols-outlined">fingerprint</span>
            <span className="material-symbols-outlined">settings</span>
          </div>
        </div>
      </div>

      <section className="flex min-h-screen flex-col lg:flex-row gap-4 pt-14 lg:pt-20 px-0 md:px-4">
        <div className="w-full lg:w-3/5 h-[calc(100vh-6rem)] lg:h-[calc(100vh-5rem)] bg-transparent border-b lg:border-b-0 lg:border-r border-outline-variant/20 relative overflow-hidden neon-shadow">
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f1015] via-transparent to-[#070708] opacity-95" />
          <div className="scanline pointer-events-none absolute inset-x-0 bottom-full h-24 opacity-10" />
          <div className="relative z-10 h-full">
            <Terminal activeTab={activeTab} onChangeTab={setActiveTab} />
          </div>
        </div>

        <div className="w-full lg:w-2/5 bg-transparent p-0 md:p-4 flex items-stretch">
          <div className="w-full rounded-3xl border border-outline-variant/20 bg-surface-container shadow-[0_20px_60px_rgba(6,182,212,0.08)] neon-shadow overflow-hidden">
            <VisualShowcase activeTab={activeTab} onChangeTab={setActiveTab} />
          </div>
        </div>
      </section>

      <nav className="lg:hidden fixed inset-x-0 bottom-0 z-50 bg-[#07080b]/95 backdrop-blur-xl border-t border-outline-variant/30 px-4 py-3">
        <div className="mx-auto flex max-w-container-max items-center justify-between gap-2">
          {(["projects", "skills", "access_logs", "contact"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              aria-current={activeTab === tab ? "page" : undefined}
              className={`flex-1 rounded-2xl border px-3 py-2 text-[10px] font-semibold text-center transition duration-200 ${
                activeTab === tab
                  ? "border-primary/30 bg-primary/10 text-primary shadow-[0_0_18px_rgba(0,240,255,0.12)]"
                  : "border-outline-variant/20 bg-surface-container-high text-on-surface-variant hover:border-primary/40 hover:bg-surface-variant"
              }`}
            >
              {tab.replaceAll("_", " ")}
            </button>
          ))}
        </div>
      </nav>
    </main>
  );
}
