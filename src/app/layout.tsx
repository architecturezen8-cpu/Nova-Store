import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-context";
import { FavoritesProvider } from "@/components/favorites/favorites-context";
import { RecentlyViewedProvider } from "@/components/product/recently-viewed-context";
import { UserProvider } from "@/components/auth/user-provider";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nova — Considered Clothing & Footwear",
  description:
    "Nova is a global atelier of considered clothing and footwear — crafted by the world's finest mills and shipped worldwide.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <UserProvider>
          <FavoritesProvider>
            <RecentlyViewedProvider>
              <CartProvider>
                <Header />
                <CartDrawer />
                <main className="min-h-screen">{children}</main>
                <Footer />
              </CartProvider>
            </RecentlyViewedProvider>
          </FavoritesProvider>
        </UserProvider>
      </body>
    </html>
  );
}
