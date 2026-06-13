import "./globals.css";
import { Fira_Sans, JetBrains_Mono } from "next/font/google";

const SITE_URL = "https://alifafriza.vercel.app";

const firaSans = Fira_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-fira-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Alif Afriza | Portofolio Cybersecurity & Data Science",
    template: "%s | Alif Afriza",
  },
  description:
    "Portfolio Alif Afriza — Mahasiswa Teknik Informatika semester 6. Cybersecurity, web development (Next.js, Flutter), dan data science (Python). Proyek live, skill, dan kontak.",
  keywords: [
    "Alif Afriza",
    "portfolio cybersecurity",
    "mahasiswa teknik informatika",
    "Next.js developer Indonesia",
    "data science portfolio",
    "ethical hacking Indonesia",
    "cybersecurity portfolio",
    "Flutter developer",
    "Python data analyst",
    "terminal portfolio",
  ],
  authors: [{ name: "Alif Afriza" }],
  creator: "Alif Afriza",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_URL,
    siteName: "Alif Afriza Portfolio",
    title: "Alif Afriza | Portofolio Cybersecurity & Data Science",
    description:
      "Portfolio interaktif Alif Afriza — cybersecurity, web development, dan data science dengan antarmuka terminal Kali Linux.",
    images: [
      {
        url: `${SITE_URL}/opengraph-image.png`,
        width: 1200,
        height: 630,
        alt: "Alif Afriza — Cybersecurity & Data Science Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alif Afriza | Portofolio Cybersecurity",
    description:
      "Portfolio interaktif Alif Afriza — cybersecurity, web development, dan data science.",
    images: [`${SITE_URL}/opengraph-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${firaSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Alif Afriza",
              url: SITE_URL,
              jobTitle: "Mahasiswa Teknik Informatika",
              description:
                "Portfolio Alif Afriza — Cybersecurity, web development, dan data science.",
              sameAs: [
                "https://github.com/Alif1232-Al",
                "https://www.linkedin.com/in/alif-afriza-973b612a5/",
                "https://www.instagram.com/popify_dev/",
              ],
            }),
          }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
