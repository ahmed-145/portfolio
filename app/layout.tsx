import type { Metadata, Viewport } from "next";
import { GeistMono } from "geist/font/mono";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import ThemeToggle from "@/components/ThemeToggle";
import Reveal from "@/components/Reveal";
const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], variable: "--font-fraunces", display: "swap" });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = "https://ahmed-145.vercel.app";
const TITLE = "Ahmed Mahmoud Abbas — Backend & DevOps Engineer";
const DESCRIPTION =
  "Backend and DevOps engineer building production-grade systems. ACR-QA (58.8% RealVuln 2026 recall, self-evaluated, 96.4% confirmed-tier precision), the oncall triage agent, Nazir, Essi. Graduated Jun 2026 — available now for remote or on-site roles.";
const OG_IMAGE = `${SITE_URL}/og?title=I+build+systems+that+ship.&subtitle=Backend+%26+DevOps+Engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Ahmed Mahmoud Abbas" }],
  keywords: [
    "Backend Engineer", "DevOps Engineer", "SRE", "Kubernetes", "Docker",
    "Rust", "Python", "Node.js", "Terraform", "Prometheus", "Grafana",
    "ACR-QA", "ferrum", "CineGraph", "Cairo", "Egypt", "Remote",
    "FastAPI", "Security Scanner", "AI Gateway",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
    url: SITE_URL,
    siteName: "Ahmed Mahmoud Abbas",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#FAF9F7",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistMono.variable} ${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}document.documentElement.dataset.theme=t;}catch(e){}})();",
          }}
        />
        <ThemeToggle />
        <Reveal />
        {children}
      </body>
    </html>
  );
}
