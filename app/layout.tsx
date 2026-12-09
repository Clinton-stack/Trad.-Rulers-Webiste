import type { Metadata } from "next";
import "./globals.css";
import "./modern.css";
import "./alternative.css";
import "./convoke-overrides.css";
import "./old.css";
import "./old-pages.css";
import "./about-pages.css";
import "./about-enhancements.css";
import "./summit-page.css";
import "./ctra-page.css";

export const metadata: Metadata = {
  title: "National Development Mega-Summit of Traditional Rulers",
  description: "The national forum for traditional rulers, community leadership and development in Nigeria.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
