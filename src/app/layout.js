import { Playfair_Display, DM_Sans, Inter } from "next/font/google";
import AppProviders from "@/components/providers/AppProviders";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-ui",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "CartIQ — AI-Powered Product Intelligence",
  description:
    "Know exactly what you're buying. CartIQ analyses nutrition, ingredients, specs, and real prices across Amazon, Flipkart & more — then gives you a personalized AI recommendation in seconds.",
  keywords: "product comparison, AI shopping, price comparison, nutrition analysis, India",
  openGraph: {
    title: "CartIQ — Smarter Shopping Decisions",
    description: "AI-powered product intelligence for Indian consumers.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${inter.variable}`}
    >
      <body>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

