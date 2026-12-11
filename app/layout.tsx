import type { Metadata } from "next";
import "./globals.css";
import "./alternative.css";
import "./convoke-overrides.css";
import "./about-pages.css";
import "./about-enhancements.css";
import "./summit-page.css";
import "./ctra-page.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ndmstr.com"),
  title: {
    default: "National Development Mega-Summit of Traditional Rulers",
    template: "%s | NDMSTR",
  },
  description: "The National Development Mega-Summit of Traditional Rulers brings traditional rulers, policymakers and communities together for national unity, peace, cultural promotion and development in Nigeria.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://ndmstr.com/",
    siteName: "National Development Mega-Summit of Traditional Rulers",
    title: "National Development Mega-Summit of Traditional Rulers",
    description: "A national forum for traditional rulers, community leadership and development in Nigeria.",
    images: [{ url: "/images/hero/hero-rulers-2.JPG", width: 1920, height: 1280, alt: "Traditional rulers gathered at the National Development Mega-Summit" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "National Development Mega-Summit of Traditional Rulers",
    description: "A national forum for traditional rulers, community leadership and development in Nigeria.",
    images: ["/images/hero/hero-rulers-2.JPG"],
  },
  icons: { icon: "/icon.png", shortcut: "/icon.png" },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://ndmstr.com/#organization",
      name: "National Development Mega-Summit of Traditional Rulers",
      alternateName: "NDMSTR",
      url: "https://ndmstr.com/",
      logo: "https://ndmstr.com/icon.png",
      description: "A national forum bringing traditional rulers, policymakers and communities together for national unity, peace, cultural promotion and development in Nigeria.",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Lamido’s Palace, Akko",
        addressLocality: "Gombe",
        addressRegion: "Gombe State",
        addressCountry: "NG",
      },
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "enquiries",
        email: "mekarans@yahoo.com",
        telephone: "+2348023668312",
        areaServed: "NG",
        availableLanguage: "en",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ndmstr.com/#website",
      url: "https://ndmstr.com/",
      name: "National Development Mega-Summit of Traditional Rulers",
      publisher: { "@id": "https://ndmstr.com/#organization" },
      inLanguage: "en-NG",
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-NG"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} /></body></html>;
}
