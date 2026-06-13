"use client";

import { useEffect, useRef, useState } from "react";

export type TerminalTab = "projects" | "skills" | "access_logs" | "contact";

interface TerminalProps {
  activeTab: TerminalTab;
  onChangeTab: (tab: TerminalTab) => void;
}

const bootSequence = [
  "[ SYSTEM BOOT SEQUENCE INITIATED ]",
  "Kali Linux 2024.1 -- Penetration Testing & Ethical Hacking",
  "kernel: Linux portfolio 6.8.0-x86_64 #1 SMP preempt",
  "[ OK ] Mounting filesystems...",
  "[ OK ] Loading kernel modules...",
  "[ OK ] Starting networking services...",
  "Welcome to PORTFOLIO OS | Semester 6 Teknik Informatika",
];

const skillOutputs = [
  "root@portfolio:~$ ./load_frameworks.sh",
  "Next.js [████████░░] 80% --status: verified",
  "Flutter [███████░░░] 70% --status: optimizing",
  "Python [█████████░] 90% --status: master",
];

const projectsOutput = [
  "root@portfolio:~$ ls -la /projects",
  "drwxr-xr-x  3 root root 4096 Jun 12 10:32 .",
  "drwxr-xr-x  3 root root 4096 Jun 11 18:45 ..",
  "drwxr-xr-x  3 root root 4096 Jun 12 09:15 cyber-sentinel-v1",
  "drwxr-xr-x  3 root root 4096 Jun 11 14:22 py-scan-scanner",
  "drwxr-xr-x  3 root root 4096 Jun 10 22:51 secure-comm-app",
];

const accessLogPool = [
  "[INFO] Fetching Kaggle Datasets via Python API... OK",
  "[SUCCESS] Next.js production build compiled successfully.",
  "[MONITOR] Singapore Node API: Operational.",
  "[TRACE] Obsidian terminal output synchronized.",
  "[DEBUG] Data analytics module loaded in 0.12s.",
  "[INFO] Flutter build cache invalidated and rebuilt.",
  "[SUCCESS] Security audit passed - 0 vulnerabilities found.",
];

const commandOptions = [
  "help",
  "clear",
  "projects",
  "ls -la /projects",
  "skills",
  "access_logs",
  "cat logs.txt",
  "contact",
  "ping socials",
];

const commandHelp = [
  "help                    - Show available commands",
  "clear                   - Clear terminal history",
  "projects                - Switch to projects dashboard",
  "ls -la /projects        - Alias for projects",
  "skills                  - Show skills and profile status",
  "access_logs             - Show live system log simulation",
  "cat logs.txt            - Alias for access_logs",
  "contact                 - Show contact channels",
  "ping socials            - Alias for contact",
];

const contactOutput = [
  "root@portfolio:~$ ping -c 5 social.connect",
  "PING social.connect (172.217.16.206) 56(84) bytes of data.",
  "64 bytes from 172.217.16.206: icmp_seq=1 ttl=117 time=12.4 ms",
  "64 bytes from 172.217.16.206: icmp_seq=2 ttl=117 time=12.8 ms",
  "64 bytes from 172.217.16.206: icmp_seq=3 ttl=117 time=11.9 ms",
  "64 bytes from 172.217.16.206: icmp_seq=4 ttl=117 time=13.2 ms",
  "64 bytes from 172.217.16.206: icmp_seq=5 ttl=117 time=12.1 ms",
];

function getTabForCommand(command: string): TerminalTab | null {
  const normalized = command.toLowerCase();
  switch (normalized) {
    case "projects":
    case "ls -la /projects":
      return "projects";
    case "skills":
      return "skills";
    case "access_logs":
    case "cat logs.txt":
      return "access_logs";
    case "contact":
    case "ping socials":
      return "contact";
    default:
      return null;
  }
}

export default function Terminal({ activeTab, onChangeTab }: TerminalProps) {
  const [history, setHistory] = useState<string[]>(bootSequence);
  const [inputValue, setInputValue] = useState("");
  const [accessLogs, setAccessLogs] = useState<string[]>([...accessLogPool.slice(0, 3)]);
  const logIndexRef = useRef(3);
  const [pendingOutput, setPendingOutput] = useState<string[]>([]);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const terminalBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const body = terminalBodyRef.current;
    if (body) {
      body.scrollTop = body.scrollHeight;
    }
  }, [history, accessLogs]);

  useEffect(() => {
    if (pendingOutput.length > 0) {
      const timer = window.setTimeout(() => {
        appendHistory(pendingOutput[0]);
        setPendingOutput((current) => current.slice(1));
      }, 90);

      return () => window.clearTimeout(timer);
    }
  }, [pendingOutput]);

  useEffect(() => {
    if (activeTab === "access_logs") {
      const interval = window.setInterval(() => {
        const idx = logIndexRef.current;
        const nextLine = accessLogPool[idx % accessLogPool.length];
        logIndexRef.current = idx + 1;
        setAccessLogs((current) => [...current.slice(-8), nextLine]);
      }, 2500);

      return () => window.clearInterval(interval);
    }
  }, [activeTab]);

  const appendHistory = (lines: string[] | string) => {
    setHistory((current) => [
      ...current,
      ...(typeof lines === "string" ? [lines] : lines),
    ]);
  };

  const updateSuggestions = (value: string) => {
    const trimmed = value.trim().toLowerCase();
    if (!trimmed) {
      setFilteredSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const matches = commandOptions.filter((cmd) => cmd.startsWith(trimmed));
    setFilteredSuggestions(matches);
    setActiveSuggestion(0);
    setShowSuggestions(matches.length > 0);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || filteredSuggestions.length === 0) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveSuggestion((current) => (current + 1) % filteredSuggestions.length);
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveSuggestion((current) => (current - 1 + filteredSuggestions.length) % filteredSuggestions.length);
    }

    if (event.key === "Tab") {
      event.preventDefault();
      setInputValue(filteredSuggestions[activeSuggestion]);
      setShowSuggestions(false);
    }
  };

  const handleCommand = (rawCommand: string) => {
    const command = rawCommand.trim();
    if (!command) return;

    appendHistory(`root@portfolio:~$ ${rawCommand}`);

    if (command === "clear") {
      setHistory(bootSequence);
      setInputValue("");
      setShowSuggestions(false);
      return;
    }

    if (command === "help") {
      setPendingOutput(commandHelp);
      setInputValue("");
      setShowSuggestions(false);
      return;
    }

    const matchedTab = getTabForCommand(command);
    if (matchedTab) {
      onChangeTab(matchedTab);

      if (matchedTab === "projects") {
        setPendingOutput(projectsOutput);
      } else if (matchedTab === "skills") {
        setPendingOutput(skillOutputs);
      } else if (matchedTab === "access_logs") {
        setPendingOutput(["Opening access logs stream...", ...accessLogs]);
      } else if (matchedTab === "contact") {
        setPendingOutput(contactOutput);
      }
      setInputValue("");
      setShowSuggestions(false);
      return;
    }

    setPendingOutput([`bash: ${command}: command not found`]);
    setInputValue("");
    setShowSuggestions(false);
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleCommand(inputValue);
  };

  return (
    <div className="h-full flex flex-col bg-surface-container-lowest border border-outline-variant/20 overflow-hidden shadow-[0_0_15px_rgba(123,0,255,0.06)] neon-shadow">
      {/* Terminal Header (hidden on small screens) */}
      <div className="hidden lg:flex bg-surface-container-high px-5 py-3 items-center gap-4 border-b border-outline-variant/30 sticky top-0 z-10">
        <div className="flex gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f56] shadow-[0_0_6px_rgba(255,95,86,0.4)]" />
          <span className="h-3 w-3 rounded-full bg-[#ffbd2e] shadow-[0_0_6px_rgba(255,189,46,0.35)]" />
          <span className="h-3 w-3 rounded-full bg-[#27c93f] shadow-[0_0_6px_rgba(39,201,63,0.35)]" />
        </div>
        <div className="flex-1 text-center text-code-sm text-on-surface-variant text-xs">
          bash — 80x24
        </div>
      </div>
      <div
        ref={terminalBodyRef}
        className="flex-1 overflow-y-auto px-4 md:px-6 py-5 text-code-sm text-primary-fixed-dim space-y-1 selection:bg-primary selection:text-on-primary font-mono terminal-scroll"
        role="log"
        aria-live="polite"
      >
        <div className="mb-4">
          <pre className="text-secondary opacity-90 leading-none font-mono text-[9px] md:text-sm lg:text-2xl select-none" aria-hidden="true">{` ██████╗ ██████╗ ██████╗ ██████╗
██╔═══██╗██╔══██╗██╔══██╗██╔══██╗
██║   ██║██████╔╝██████╔╝██║  ██║
██║   ██║██╔══██╗██╔══██╗██║  ██║
╚██████╔╝██║  ██║██║  ██║██████╔╝
 ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ `}</pre>
          <span className="sr-only">Portfolio Terminal</span>
          <p className="mt-2 text-on-surface-variant">[ System boot sequence complete ]</p>
          <p className="text-on-surface-variant">[ Welcome back, Alif Afriza ]</p>
        </div>

        {history.map((line, index) => (
          <p key={`${line}-${index}`} className="whitespace-pre-wrap leading-relaxed text-sm">
            {line}
          </p>
        ))}

        {activeTab === "access_logs" && accessLogs.length > 0 && (
          <div className="space-y-1 pt-3 border-t border-outline-variant/20">
            {accessLogs.map((log, index) => (
              <p
                key={`log-${index}`}
                className={`text-xs leading-relaxed ${
                  log.includes("[SUCCESS]")
                    ? "text-secondary-fixed-dim"
                    : log.includes("[ERROR]")
                      ? "text-error"
                      : "text-on-surface-variant"
                }`}
              >
                {log}
              </p>
            ))}
          </div>
        )}

        <div className="mt-4 text-primary-fixed-dim">
          <span className="text-primary">root@portfolio:~$</span>
          <span className="ml-2 inline-block w-2 h-5 bg-secondary-fixed-dim animate-pulse rounded-sm" aria-hidden="true" />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t border-outline-variant/30 px-4 md:px-6 py-4 bg-surface-container-high">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="text-primary-fixed-dim font-code-sm text-sm">root@portfolio:~$</span>
            <label htmlFor="terminal-input" className="sr-only">Terminal command input</label>
            <input
              id="terminal-input"
              value={inputValue}
              onChange={(event) => {
                const value = event.target.value;
                setInputValue(value);
                updateSuggestions(value);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Type command..."
              className="flex-1 bg-transparent text-code-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded"
              autoFocus
            />
            <button
              type="submit"
              className="rounded px-3 py-1.5 text-xs font-semibold bg-primary text-surface hover:bg-primary-container transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
            >
              enter
            </button>
          </div>
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="rounded-2xl border border-outline-variant/20 bg-surface-container-high p-2 text-xs text-on-surface-variant shadow-[0_0_18px_rgba(0,240,255,0.08)]">
              <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-[0.3em] text-secondary-fixed-dim">
                <span>Suggestions</span>
                <span>Tab to complete</span>
              </div>
              <ul className="space-y-1" role="listbox" aria-label="Command suggestions">
                {filteredSuggestions.map((suggestion, index) => (
                  <li key={suggestion}>
                    <button
                      type="button"
                      onClick={() => {
                        setInputValue(suggestion);
                        setShowSuggestions(false);
                      }}
                      className={`w-full text-left rounded-xl px-3 py-2 transition ${
                        index === activeSuggestion
                          ? "bg-primary/15 text-primary"
                          : "hover:bg-surface-variant"
                      }`}
                    >
                      {suggestion}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
