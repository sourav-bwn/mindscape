import { Unbounded, Space_Grotesk } from "next/font/google";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  title: "MINDSCAPE - The Neural Learning Universe",
  description:
    "A learning platform so intelligent it feels like it knows you better than you know yourself. AI-powered, gamified, immersive education.",
  keywords: ["learning", "AI", "education", "gamification", "knowledge graph", "online learning"],
  openGraph: {
    title: "MINDSCAPE - The Neural Learning Universe",
    description: "The most advanced AI-powered learning platform ever built.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MINDSCAPE - The Neural Learning Universe",
    description: "The most advanced AI-powered learning platform ever built.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`min-h-screen bg-black text-white antialiased ${unbounded.variable} ${spaceGrotesk.variable}`}>
        {children}
      </body>
    </html>
  );
}
