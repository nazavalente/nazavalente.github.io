import "./globals.css";
import { version } from "../../package.json";

export const metadata = {
  title: "Nazario Jose Valente da Cruz | Portfolio",
  description: "Research, production systems and selected projects by Nazario Jose Valente da Cruz, an Informatics student focused on data and AI engineering.",
  other: {
    "portfolio-version": version,
    "portfolio-revision": process.env.GITHUB_SHA || "local"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
