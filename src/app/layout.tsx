import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import ScrollTop from "@/components/layout/ScrollTop";
import CustomCursor from "@/components/layout/CustomCursor";
import Header from "@/components/layout/main/Header";
import Footer from "@/components/layout/main/Footer";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"]
});

export const metadata: Metadata = {
  title: {
    template: "%s | Soluzn",
    default: "Soluzn | Moviendo lo que importa"
  },
  description: "Moviendo lo que importa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Soluzn" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className={`${montserrat.variable} antialiased scrollbar-minimal`}>
        {/* <SmoothScroll> */}
        <Header />
        {children}
        <ScrollTop />
        {/* </SmoothScroll> */}
        <Footer />
      </body>
    </html>
  );
}