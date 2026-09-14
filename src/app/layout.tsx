import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import Script from 'next/script';

export const metadata: Metadata = {
  metadataBase: new URL("https://vjshrinath.vercel.app"),
  title: {
    default: "Freelance Web Developer in India | Vijay Shrinath",
    template: "%s | Vijay Shrinath",
  },
  description: "Hire a freelance web developer in India. I build fast, scalable websites, web applications, and mobile apps for businesses, startups, and founders.",
  keywords: ["freelance web developer India", "hire web developer", "custom web development", "React developer", "Next.js developer", "Flutter developer", "full stack developer India", "web application development"],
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
    description: "I build fast, scalable websites and web applications for businesses and startups. Custom web development, React, Next.js, Flutter, and full-stack solutions.",
    url: "https://vjshrinath.vercel.app",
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
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Freelance Web Developer in India | Vijay Shrinath",
    description: "I build fast, scalable websites and web applications for businesses, startups, and founders.",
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
    canonical: "https://vjshrinath.vercel.app",
  },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0A',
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
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet" />
        
        {/* JSON-LD Structured Data — Person + WebSite */}
        <Script id="json-ld-person" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Vijay Gopal Shrinath",
            "alternateName": "Vijay Shrinath",
            "url": "https://vjshrinath.vercel.app",
            "image": "https://vjshrinath.vercel.app/profile-photo.jpeg",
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
              "@id": "https://vjshrinath.vercel.app"
            }
          })}
        </Script>
        <Script id="json-ld-website" type="application/ld+json" strategy="afterInteractive">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            "name": "Vijay Shrinath — Freelance Web Developer",
            "url": "https://vjshrinath.vercel.app"
          })}
        </Script>
      </head>
      <body className="font-sans antialiased bg-background text-foreground" suppressHydrationWarning>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
