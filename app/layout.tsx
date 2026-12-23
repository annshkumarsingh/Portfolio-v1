import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { MotionRoot } from "@/components/MotionRoot";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CommandPalette } from "@/components/CommandPalette";
import { QuickDock } from "@/components/QuickDock";
import { ScrollProgressBar } from "@/components/TactilePrimitives";
import { profile } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(profile.website),
  title: {
    default: `${profile.name} | ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.extendedSummary,
  keywords: [
    "Annsh Kumar Singh",
    "Backend Engineer",
    "Software Engineer",
    "Full Stack Developer",
    "Node.js",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "GraphQL",
    "Next.js",
    "System Design",
  ],
  authors: [{ name: profile.name, url: profile.website }],
  creator: profile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: profile.website,
    siteName: profile.name,
    title: `${profile.name} | ${profile.role}`,
    description: profile.summary,
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role}`,
    description: profile.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
    var accent = localStorage.getItem('accent');
    if (accent === 'cyan' || accent === 'amber' || accent === 'violet' || accent === 'emerald') {
      document.documentElement.setAttribute('data-accent', accent);
    } else {
      document.documentElement.setAttribute('data-accent', 'emerald');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
    document.documentElement.setAttribute('data-accent', 'emerald');
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-accent="emerald"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--fg)] focus:text-[var(--bg)] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <ThemeProvider>
          <MotionRoot>
            <div
              aria-hidden
              className="pointer-events-none fixed inset-0 z-0 surface-noise opacity-[0.028] dark:opacity-[0.038]"
            />
            <ScrollProgressBar />
            <Navbar />
            <div id="main-content" className="relative z-10 flex-1">
              {children}
            </div>
            <Footer />
            <QuickDock />
            <CommandPalette />
          </MotionRoot>
        </ThemeProvider>
      </body>
    </html>
  );
}
