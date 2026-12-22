import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cinzel = localFont({
  src: "./fonts/Cinzel-Variable.ttf",
  variable: "--font-cinzel",
  weight: "400 900",
  display: "swap",
});

const cormorant = localFont({
  src: "./fonts/CormorantGaramond-Variable.ttf",
  variable: "--font-cormorant",
  weight: "300 700",
  display: "swap",
});

const notoTelugu = localFont({
  src: "./fonts/NotoSerifTelugu-Variable.ttf",
  variable: "--font-noto-telugu",
  weight: "100 900",
  display: "swap",
});

const plusJakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.ttf",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alekhya-weds-harikrishna.vercel.app"),
  title: "Dr. Alekhya & Hari Krishna — Wedding Invitation | కల్యాణ వైభోగమే",
  description:
    "Sri Paidi Venu Gopalam & Smt. Bharathamma joyfully invite you to celebrate the traditional Telugu Hindu wedding of Dr. Alekhya and Hari Krishna on January 1, 2027 (Muhurtham: 3:31 AM, early hours of Saturday) at SVA Grand Conventions & Resorts, Peddapadu, Srikakulam District.",
  openGraph: {
    title: "Dr. Alekhya & Hari Krishna | Wedding Invitation",
    description:
      "॥ శ్రీ గణేశాయ నమః ॥ Dec 29–Jan 2 • Wedding Dinner: Jan 1 (7 PM onwards) & Muhurtham: 3:31 AM (Early hours of Sat) at SVA Grand Conventions & Resorts, Srikakulam.",
    url: "https://alekhya-weds-harikrishna.vercel.app/",
    siteName: "Dr. Alekhya & Hari Krishna Wedding",
    images: [
      {
        url: "/images/og-wedding-card.jpg",
        width: 1200,
        height: 630,
        alt: "Dr. Alekhya & Hari Krishna Wedding Invitation",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dr. Alekhya & Hari Krishna | Wedding Invitation",
    description:
      "Join us for the wedding celebrations of Dr. Alekhya & Hari Krishna (Dec 29 – Jan 2) at SVA Grand Conventions & Resorts, Peddapadu, Srikakulam District.",
    images: ["/images/og-wedding-card.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${cinzel.variable} ${cormorant.variable} ${notoTelugu.variable} ${plusJakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FFF8E9] text-[#4A0B1A] font-sans selection:bg-[#C9A45C]/30 selection:text-[#6D1429]">
        {children}
      </body>
    </html>
  );
}
