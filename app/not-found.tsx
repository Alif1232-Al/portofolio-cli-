import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] text-on-surface">
      <div className="text-center space-y-6 px-4">
        <div>
          <pre className="text-primary opacity-80 leading-none font-mono text-xs md:text-sm select-none" aria-hidden="true">{` ██████╗  ██████╗ ██████╗ ███████╗
 ██╔══██╗██╔═══██╗██╔══██╗██╔════╝
 ██████╔╝██║   ██║██████╔╝█████╗  
 ██╔═══╝ ██║   ██║██╔══██╗██╔══╝  
 ██║     ╚██████╔╝██║  ██║███████╗
 ╚═╝      ╚═════╝ ╚═╝  ╚═╝╚══════╝`}</pre>
          <span className="sr-only">404 — Page Not Found</span>
        </div>
        <p className="text-on-surface-variant text-sm font-mono">
          bash: cd: no such file or directory
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-5 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-400 focus-visible:outline-offset-2"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}
