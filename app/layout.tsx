import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hz7 Uncensored — Image Studio",
  description: "Estúdio de criação de imagens com IA."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
