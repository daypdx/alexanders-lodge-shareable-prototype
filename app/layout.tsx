import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Alexander's Lodge — Private Website Concept",
    template: "%s | Alexander's Lodge Concept",
  },
  description: "A private, independent website concept for Alexander's Lodge at Mt. Rainier.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false, noimageindex: true },
  },
  icons: {},
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <meta name="robots" content="noindex,nofollow,noarchive,noimageindex" />
      </head>
      <body>{children}</body>
    </html>
  );
}
