import type { Metadata } from "next";
import "@/globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Motokroy.complex - Premium Car Auctions",
  description: "Exclusive luxury car marketplace and auction platform. Discover premium vehicles with curated listings.",
  keywords: "car auction, luxury vehicles, auto marketplace, premium cars",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
