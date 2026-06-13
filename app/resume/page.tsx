import Link from "next/link";

export const metadata = {
  title: "Resume - Alif Afriza",
  description: "Curriculum vitae Alif Afriza, mahasiswa semester 6 Teknik Informatika dengan gaya Kali Linux.",
};

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#09090b] text-on-surface font-body-md px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl rounded-[2rem] border border-outline-variant/20 bg-surface-container-high shadow-[0_0_40px_rgba(0,240,255,0.12)] neon-shadow overflow-hidden">
        <div className="border-b border-outline-variant/20 bg-[#071011]/80 px-6 py-6 backdrop-blur-xl">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-secondary-fixed-dim">Curriculum Vitae</p>
              <h1 className="mt-2 text-3xl font-headline-md text-primary">Alif Afriza</h1>
              <p className="mt-2 text-sm text-on-surface-variant">Mahasiswa Semester 6 Teknik Informatika • Cybersecurity • Web & Data Science</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="/Alif_Afriza_CV.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-xs font-semibold text-primary transition hover:bg-primary/15"
              >
                <span className="material-symbols-outlined text-sm">download</span>
                Download PDF
              </a>
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-outline-variant/20 bg-surface px-4 py-2 text-xs font-semibold text-on-surface transition hover:border-primary/40"
              >
                <span className="material-symbols-outlined text-sm">arrow_back</span>
                Back to Portfolio
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-5 p-6 lg:grid-cols-[1.4fr_0.9fr] lg:gap-6">
          <section className="space-y-6">
            <div className="rounded-3xl border border-outline-variant/20 bg-surface p-6 shadow-[0_0_30px_rgba(0,240,255,0.08)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary-fixed-dim">Ringkasan</h2>
              <p className="mt-3 text-sm leading-7 text-on-surface-variant">
                Saya adalah mahasiswa semester 6 Teknik Informatika dengan minat utama pada keamanan siber, pengembangan aplikasi web, dan data science. Berpengalaman membangun proyek dashboard, otomasi sosial media, serta dataset analitik yang siap dipakai.
              </p>
            </div>

            <div className="rounded-3xl border border-outline-variant/20 bg-surface p-6 shadow-[0_0_30px_rgba(0,240,255,0.08)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary-fixed-dim">Pengalaman & Proyek</h2>
              <div className="mt-4 space-y-5">
                <article className="rounded-3xl border border-outline-variant/20 bg-[#05080b] p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-secondary-fixed-dim">Social Tools by ZA</p>
                  <p className="mt-2 text-sm text-on-surface">Platform web untuk otomasi media sosial dan alat multimedia dengan integrasi API modern.</p>
                  <p className="mt-3 text-[11px] text-primary">Next.js • Tailwind • API Integration • Deployment</p>
                </article>
                <article className="rounded-3xl border border-outline-variant/20 bg-[#05080b] p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-secondary-fixed-dim">Aplikasi Perhitungan RAB</p>
                  <p className="mt-2 text-sm text-on-surface">Dashboard manajemen Rencana Anggaran Biaya bangunan dengan kalkulasi otomatis dan tampilan administratif.</p>
                  <p className="mt-3 text-[11px] text-primary">React • Dashboard • Financial Tool</p>
                </article>
                <article className="rounded-3xl border border-outline-variant/20 bg-[#05080b] p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-secondary-fixed-dim">Indonesian Social Media Toxicity Dataset</p>
                  <p className="mt-2 text-sm text-on-surface">Dataset analisis sentimen dan toksisitas bahasa Indonesia untuk penelitian machine learning.</p>
                  <p className="mt-3 text-[11px] text-primary">Data Science • Python • Kaggle</p>
                </article>
              </div>
            </div>

            <div className="rounded-3xl border border-outline-variant/20 bg-surface p-6 shadow-[0_0_30px_rgba(0,240,255,0.08)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary-fixed-dim">Pendidikan</h2>
              <div className="mt-4 space-y-3 text-sm text-on-surface-variant">
                <p>Semester 6, Teknik Informatika</p>
                <p>Fokus pembelajaran: Sistem keamanan, jaringan komputer, machine learning, dan pengembangan perangkat lunak.</p>
              </div>
            </div>
          </section>

          <aside className="space-y-5">
            <div className="rounded-3xl border border-outline-variant/20 bg-surface p-6 shadow-[0_0_30px_rgba(0,240,255,0.08)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary-fixed-dim">Skill Utama</h2>
              <ul className="mt-4 space-y-3 text-sm text-on-surface-variant">
                <li>• Next.js / React</li>
                <li>• Tailwind CSS</li>
                <li>• Python / Data Science</li>
                <li>• Docker / PostgreSQL</li>
                <li>• Cybersecurity & ethical hacking</li>
              </ul>
            </div>
            <div className="rounded-3xl border border-outline-variant/20 bg-surface p-6 shadow-[0_0_30px_rgba(0,240,255,0.08)]">
              <h2 className="text-sm font-semibold uppercase tracking-[0.35em] text-secondary-fixed-dim">Kontak</h2>
              <div className="mt-4 space-y-3 text-sm text-on-surface-variant">
                <p>GitHub: <a href="https://github.com/Alif1232-Al" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-cyan-200">Alif1232-Al</a></p>
                <p>LinkedIn: <a href="https://www.linkedin.com/in/alif-afriza-973b612a5/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-cyan-200">alif-afriza-973b612a5</a></p>
                <p>Instagram: <a href="https://www.instagram.com/popify_dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-cyan-200">popify_dev</a></p>
                <p>WhatsApp: <a href="https://wa.me/6285177824235" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-cyan-200">+62 851-7782-4235</a></p>
                <p>Email: <a href="mailto:yukikatherina@gmail.com" className="text-primary hover:text-cyan-200">yukikatherina@gmail.com</a></p>
              </div>
            </div>
            <div className="rounded-3xl border border-outline-variant/20 bg-[#071011]/90 p-6 text-sm text-on-surface-variant">
              <p className="text-[11px] uppercase tracking-[0.35em] text-secondary-fixed-dim">Style</p>
              <p className="mt-3 leading-7">Tampilan ini terinspirasi tema Kali Linux dengan nuansa terminal neon, tipografi monospaced, dan aksen cyber.</p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
