
import "./globals.css";
export const metadata = {
  title: "MD Compare — Side-by-Side Markdown Diff & Compare Tool",
  description:
    "Compare Markdown text side-by-side with live preview and diff highlighting. Clean, fast, browser-based Markdown comparison tool for developers, writers, and docs teams.",
  keywords: [
    "markdown compare",
    "markdown diff",
    "md diff",
    "compare markdown files",
    "markdown comparison tool",
    "side by side markdown",
    "markdown editor compare"
  ]
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
