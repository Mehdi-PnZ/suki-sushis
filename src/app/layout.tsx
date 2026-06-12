import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Suki Sushi - Les recettes que l'on propose",
  description: "Découvrez nos délicieux sushis rolls : Philadelphie, Veggie, Shrimp, Suki Crousti, Suki Tuna. Les prix incluent une canette au choix ainsi qu'une sauce.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${inter.variable} ${playfair.variable}`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
