import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/context/CartContext";
import { AuthProvider } from "@/lib/context/AuthContext";
import { RouteGuardian } from "@/components/RouteGuardian";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vyshnavi Bakery | Fresh Cakes, Pastries & Snacks",
  description: "Freshly prepared cakes, pastries, puffs, and snacks at Vyshnavi Bakery. Explore our menu, customize your order, and place it directly via WhatsApp for quick pickup or delivery.",
  keywords: ["Vyshnavi Bakery", "Bakery near me", "Fresh Cakes", "Puffs", "Pastries", "WhatsApp Cake Order", "Hyderabad Bakery"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <AuthProvider>
          <RouteGuardian>
            <CartProvider>
              {children}
            </CartProvider>
          </RouteGuardian>
        </AuthProvider>
      </body>
    </html>
  );
}
