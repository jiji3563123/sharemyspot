import "./globals.css";
import { ReactNode } from "react";
import Header from "@/components/header";

export const metadata = {
  title: "ShareMySpot",
  description: "Partager et réserver des espaces éphémères",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Header />
        <main className="pt-24">{children}</main>
      </body>
    </html>
  );
}
