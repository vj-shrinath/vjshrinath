import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import ScrollProgressBar from "@/components/shared/ScrollProgressBar";
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL("https://vjshrinath.pages.dev"),
  title: {
    default: "Freelance Web Developer in India | Vijay Shrinath",
    template: "%s | Vijay Shrinath",
  },
  description: "Hire a freelance web developer in India. I build fast, scalable websites, web applications, and mobile apps for businesses, startups, and founders.",
  keywords: [
    "freelance web developer India",
    "web developer in Pune",
    "web developer in Maharashtra",
    "hire remote Next.js developer India",
    "SaaS MVP development India",
    "white label React developer",
    "Flutter developer India",
    "custom web application development",
  ],
  authors: [{ name: "Vijay Gopal Shrinath" }],
  creator: "Vijay Gopal Shrinath",
  publisher: "Vijay Gopal Shrinath",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  verification: {
    google: "kb1KnyXlQzjYtnbE9VluOFI-4OYNg15RadI7wSBLcZQ",
  },
  openGraph: {
    title: "Freelance Web Developer in India | Vijay Shrinath",
    description: "I build fast, scalable websites and web applications for businesses in Maharashtra, across India, and globally. Next.js, React, Flutter, and full-stack solutions.",
    url: "https://vjshrinath.pages.dev",
    siteName: "Vijay Shrinath — Web Developer",
    images: [
      {
        url: "/profile-photo.jpeg",
        width: 400,
        height: 400,
        alt: "Vijay Gopal Shrinath — Freelance Web Developer in India",
      },
    ],
    locale: "en_IN",
    alternateLocale: ["en_US", "en_GB"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Freelance Web Developer in India | Vijay Shrinath",
    description: "Fast websites, SaaS MVPs, and Flutter mobile apps for businesses across Maharashtra, India, and worldwide.",
    images: ["/profile-photo.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: "https://vjshrinath.pages.dev",
  },
};

export const viewport: Viewport = {
  themeColor: '#0b0d14',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700&display=swap" rel="stylesheet" />
        
        {/* JSON-LD Structured Data — Person + WebSite */}
        <Script id="json-ld-person" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Vijay Gopal Shrinath",
            "alternateName": "Vijay Shrinath",
            "url": "https://vjshrinath.pages.dev",
            "image": "https://vjshrinath.pages.dev/profile-photo.jpeg",
            "sameAs": [
              "https://github.com/vj-shrinath",
              "https://linkedin.com/in/vjshrinath",
              "https://instagram.com/vjshrinath"
            ],
            "jobTitle": "Freelance Web Developer",
            "description": "Freelance web developer based in Pune, India. I build fast, scalable websites, web applications, and mobile apps for businesses, startups, and founders using React, Next.js, Flutter, and modern web technologies.",
            "knowsAbout": ["Web Development", "React", "Next.js", "Flutter", "Node.js", "Full-Stack Development", "Mobile App Development", "Technical SEO"],
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Pune",
              "addressRegion": "Maharashtra",
              "addressCountry": "IN"
            },
            "email": "vjshrinath@outlook.com",
            "telephone": "+91-8668439274",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://vjshrinath.pages.dev"
            }
          })}
        </Script>
        <Script id="json-ld-website" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Vijay Shrinath — Freelance Web Developer",
            "url": "https://vjshrinath.pages.dev"
          })}
        </Script>
        <Script id="json-ld-professional-service" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Vijay Shrinath — Web & App Development",
            "url": "https://vjshrinath.pages.dev",
            "image": "https://vjshrinath.pages.dev/profile-photo.jpeg",
            "telephone": "+91-8668439274",
            "email": "vjshrinath@outlook.com",
            "priceRange": "$$",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Pune",
              "addressRegion": "Maharashtra",
              "addressCountry": "IN"
            },
            "areaServed": [
              { "@type": "City", "name": "Pune" },
              { "@type": "City", "name": "Pimpri-Chinchwad" },
              { "@type": "City", "name": "Nashik" },
              { "@type": "City", "name": "Nagpur" },
              { "@type": "City", "name": "Chhatrapati Sambhajinagar" },
              { "@type": "City", "name": "Kolhapur" },
              { "@type": "City", "name": "Thane" },
              { "@type": "City", "name": "Navi Mumbai" },
              { "@type": "City", "name": "Mumbai" },
              { "@type": "City", "name": "Satara" },
              { "@type": "City", "name": "Solapur" },
              { "@type": "City", "name": "Sangli" },
              { "@type": "City", "name": "Jalgaon" },
              { "@type": "City", "name": "Amravati" },
              { "@type": "City", "name": "Ahmednagar" },
              { "@type": "State", "name": "Maharashtra" },
              { "@type": "Country", "name": "India" },
              { "@type": "Country", "name": "United States" },
              { "@type": "Country", "name": "United Kingdom" },
              { "@type": "Country", "name": "United Arab Emirates" },
              { "@type": "Country", "name": "Australia" },
              { "@type": "Country", "name": "Singapore" }
            ]
          })}
        </Script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground" suppressHydrationWarning>
        <ScrollProgressBar />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
