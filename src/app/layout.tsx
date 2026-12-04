import "./globals.css";
import type { Metadata, Viewport } from "next";

const SITE_URL = "https://susmitpy.github.io";
const TITLE = "Susmit Vengurlekar | Data Systems Architect";
const DESCRIPTION =
  "Architecting Data Systems & Interfaces - Bridging complex Backend pipelines with intuitive Frontend experiences.";
const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: TITLE,
  type: "image/png",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: "Susmit Vengurlekar", url: SITE_URL }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Susmit Vengurlekar",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  verification: { google: "uRqoQfBqaoExjqHsZoJbTSH9HgddtkeIznvGyCRnuSE" },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }}>
      <body
        className="antialiased font-sans"
        style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-primary)' }}
      >
        {children}
      </body>
    </html>
  );
}
