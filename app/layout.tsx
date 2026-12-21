import type { Metadata } from "next";
import "@fontsource/barlow-condensed/latin-800.css";
import "@fontsource/barlow-condensed/latin-800-italic.css";
import "./tailwind.css";
import "./globals.css";
import "./hero.css";

export const metadata: Metadata = {
  title: "Kickboxing San Javier",
  description: "Conoce Kickboxing San Javier: clases, comunidad y entrenamiento en la Región del Maule. Consulta horarios y planes por WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
