import type { Metadata } from "next";
import "./globals.css";
import { Header } from "./components/layout/Header";

export const metadata: Metadata = {
  title: "OutsideDept — Full-Stack E-commerce Studio",
  description:
    "OutsideDept è il tuo reparto e-commerce esterno. Strategia, tecnologia, marketing e operations in un unico team che vive di KPI, margini e carrelli chiusi.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="it">
      <body className="bg-neutral-950 text-neutral-50 antialiased">
        <div className="min-h-screen">
          <Header />
          {children}
        </div>
      </body>
    </html>
  );
}
