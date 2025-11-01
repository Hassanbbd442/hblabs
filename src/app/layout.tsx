import "./globals.css";
import "../styles/typography.css";
import "../styles/animations.css";
import { ThemeProvider } from "next-themes";
import type { Metadata } from "next";

// ✅ Global Site Metadata
export const metadata: Metadata = {
  title: "hbabalduLabs — Innovating Beyond Boundaries",
  description:
    "hbabalduLabs is a multidisciplinary innovation lab exploring AI, Blockchain, and emerging computational frontiers.",
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "hbabalduLabs",
    description: "Innovating Beyond Boundaries",
    url: "https://hbabalduLabs.com",
    siteName: "hbabalduLabs",
    images: [
      {
        url: "/og-preview.png",
        width: 1200,
        height: 630,
        alt: "hbabalduLabs — Innovating Beyond Boundaries",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "hbabalduLabs",
    description: "Innovating Beyond Boundaries",
    images: ["/og-preview.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className="antialiased min-h-screen text-[var(--text-primary)] bg-[var(--background)] transition-colors duration-500"
        suppressHydrationWarning
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
