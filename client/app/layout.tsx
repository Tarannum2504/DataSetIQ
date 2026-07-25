import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DataSetIQ — AI Project Planner & Mission Control",
  description:
    "Intelligent ML project scoping engine providing dataset recommendations, model architectures, data pipelines, and implementation roadmaps.",
  keywords: [
    "AI",
    "Machine Learning",
    "Dataset Recommendation",
    "Data Science",
    "Project Scoping",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} dark`}
    >
      <body className="bg-[var(--bg-base)] text-[var(--text-primary)] min-h-screen bg-blueprint-grid antialiased">
        {children}
      </body>
    </html>
  );
}
