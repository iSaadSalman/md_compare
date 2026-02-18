
import "./globals.css";
import Analytics from "./analytics";
export const metadata = {
  title: "MD Compare — Side-by-Side Markdown Compare Tool",
  description:
    "Compare Markdown text side-by-side with live preview. Clean, fast, browser-based Markdown comparison tool for developers, writers, and docs teams.",
  keywords: [
    "markdown compare",
    "compare markdown files",
    "markdown comparison tool",
    "side by side markdown",
    "markdown editor compare"
  ],
  openGraph: {
    title: "MD Compare — Markdown Compare Tool",
    description:
      "Side-by-side Markdown comparison with live preview highlighting.",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MD Compare — Markdown Compare Tool"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "MD Compare — Markdown Compare Tool",
    description:
      "Side-by-side Markdown comparison with live preview highlighting.",
    images: ["/og-image.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <Analytics />
      <body>{children}</body>
    </html>
  );
}
