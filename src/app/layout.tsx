import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/styles/globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { CommandPalette } from "@/components/CommandPalette";
import { ChatAssistantLauncher } from "@/components/ChatAssistantLauncher";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000"
};

export const metadata: Metadata = {
  title: "Shivanandh V | AI/ML & Full-Stack Developer",
  description:
    "Portfolio of Shivanandh V (@KL1student), a Computer Science Engineering graduate building machine learning systems and full-stack applications with Python, PyTorch, React, and Node.js.",
  keywords: [
    "Shivanandh V",
    "KL1student",
    "AI/ML Developer",
    "Full-Stack Developer",
    "Machine Learning",
    "MindMate",
    "Infosys Springboard",
    "PyTorch",
    "Computer Vision",
    "Next.js Portfolio"
  ],
  authors: [{ name: "Shivanandh V", url: "https://github.com/KL1student" }],
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🧠</text></svg>"
  },
  metadataBase: new URL("https://shivanandhv.vercel.app"),
  verification: {
    google: "HgOjVJSBB46SAGKJu5chjfnGI2MvU3FEtKjaVEb1GTA",
},
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    title: "Shivanandh V | AI/ML & Full-Stack Developer",
    description: "AI/ML systems and full-stack applications by Shivanandh V.",
    siteName: "Shivanandh V Portfolio",
    images: [{
      url: "/portfolio-preview.png",
      width: 1200,
      height: 630,
      alt: "Shivanandh V — AI/ML and full-stack developer"
    }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivanandh V | AI/ML & Full-Stack Developer",
    description: "AI/ML systems and full-stack applications by Shivanandh V.",
    images: ["/portfolio-preview.png"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased selection:bg-cyan-500/20 selection:text-cyan-300">
        <ThemeProvider>
          {/* Navigation Bar */}
          <Navigation />

          {/* Main Application Container */}
          <div id="top" className="relative z-10">{children}</div>

          <ChatAssistantLauncher />

          {/* Global Spotlight ⌘K Command Palette */}
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
