import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TELBAT - Sécurité électronique en RDC | Vidéosurveillance, alarme, contrôle d’accès",
  description:
    "TELBAT installe des systèmes de vidéosurveillance, alarme intrusion, contrôle d’accès et sécurité incendie pour résidences, entreprises et sites sensibles en RDC. Intervention à Kinshasa et sur toute la République Démocratique du Congo.",
  keywords: [
    "sécurité électronique RDC",
    "vidéosurveillance Kinshasa",
    "alarme intrusion RDC",
    "contrôle d’accès Kinshasa",
    "sécurité incendie RDC",
    "installation caméra Kinshasa",
    "sécurité électronique République Démocratique du Congo",
    "gestion des ouvrants RDC",
  ],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}