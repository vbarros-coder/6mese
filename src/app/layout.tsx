import type { Metadata, Viewport } from "next";
import { playfair, inter, dancingScript } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "6 meses em órbita",
  description:
    "Uma viagem pelo nosso universo — feliz seis meses. Um presente entre estrelas.",
};

export const viewport: Viewport = {
  themeColor: "#070A1E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${inter.variable} ${dancingScript.variable}`}
    >
      <body className="min-h-screen bg-night font-sans text-starlight antialiased">
        {children}
      </body>
    </html>
  );
}
