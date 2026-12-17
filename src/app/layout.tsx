import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sudeesh Kumar | Full Stack Engineer Portfolio",
  description:
    "Sudeesh Kumar is a Full Stack Engineer with 3+ years of experience and 30+ production projects: multi-tenant SaaS, headless CMS platforms, and high-performance websites built with React, Next.js, Node.js, Prisma, and TypeScript.",
  openGraph: {
    title: "Sudeesh Kumar | Full Stack Engineer",
    description:
      "Full Stack Engineer building multi-tenant SaaS, CMS platforms and high-performance web apps.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

// Applies the saved theme before first paint to avoid a light/dark flash
const themeScript = `try{document.documentElement.setAttribute("data-theme",localStorage.getItem("theme")==="dark"?"dark":"light")}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${outfit.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link
          rel="preload"
          as="image"
          href="/hero_avatar_man.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <link
          rel="preconnect"
          href="https://cdn.simpleicons.org"
          crossOrigin=""
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
