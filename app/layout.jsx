import { Outfit, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
// Components
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { profile } from "@/lib/data";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const siteDescription =
  "Tayyab Cheema is an IT support engineer in Bucharest, Romania. Onsite desktop support, Cisco networking, retail POS, deployments and mobile QA testing for eSIM, RTT and network operator features.";

export const metadata = {
  metadataBase: new URL(profile.portfolio),
  title: {
    default: "Tayyab Cheema | IT Support Engineer — Bucharest, Romania",
    template: "%s | Tayyab Cheema",
  },
  description: siteDescription,
  keywords: [
    "IT support engineer",
    "desktop support",
    "technical support",
    "L1 L2 support",
    "Cisco networking",
    "mobile QA testing",
    "eSIM testing",
    "Bucharest",
    "Romania",
  ],
  authors: [{ name: profile.name }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tayyab Cheema | IT Support Engineer",
    description: siteDescription,
    url: profile.portfolio,
    siteName: "Tayyab Cheema",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tayyab Cheema | IT Support Engineer",
    description: siteDescription,
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdfcfa" },
    { media: "(prefers-color-scheme: dark)", color: "#111927" },
  ],
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: siteDescription,
  email: `mailto:${profile.email}`,
  telephone: profile.phoneHref,
  url: profile.portfolio,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bucharest",
    addressCountry: "RO",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsLanguage: ["English", "Romanian", "Italian", "Urdu"],
  alumniOf: [
    "Università degli Studi di Genova",
    "University of Gujrat",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${outfit.variable} ${plexMono.variable} bg-background`}
    >
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <Header />
          {children}
          <Footer />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
