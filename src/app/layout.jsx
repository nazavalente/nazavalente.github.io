import "./globals.css";
import { version } from "../../package.json";

export const metadata = {
  title: "Nazario Jose Valente da Cruz | Portfolio",
  description: "Informatics student, full-stack developer, and data analyst enthusiast portfolio.",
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
