import type { Metadata, Viewport } from "next";
import { Gabarito, Geist } from "next/font/google";
import { resume } from "@/content/resume";
import "@/styles/globals.css";

const display = Gabarito({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Geist({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Runs before first paint: applies a saved dark theme without a flash. Light is the default.
const themeScript = `(function(){var r=document.documentElement,t;try{t=localStorage.getItem("theme")}catch(e){}r.classList.toggle("dark",t==="dark")})()`;

const title = `${resume.name} | Health Data Science Portfolio`;
const description = resume.summary;

export const metadata: Metadata = {
  metadataBase: new URL(resume.siteUrl),
  title,
  description,
  authors: [{ name: resume.name, url: resume.siteUrl }],
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: resume.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f0e4d2",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:bg-ink focus:px-4 focus:py-2.5 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
