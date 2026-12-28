import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./controls.css";
import "./motion.css";
import ThemeProvider from "@/components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-ivan-andrade-ux-ui-produc.vercel.app"),
  title: "Iván Andrade — Product Designer UX/UI · Diseño y construyo productos web con IA",
  description:
    "Portfolio de Iván Andrade: Product Designer UX/UI que diseña productos digitales y los construye con IA, desde el primer flujo hasta webs y sistemas publicados.",
  icons: {
    icon: [
      { url: "/brand/ivan-andrade-monogram-light.svg", type: "image/svg+xml", media: "(prefers-color-scheme: light)" },
      { url: "/brand/ivan-andrade-monogram-dark.svg", type: "image/svg+xml", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-icon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: "Iván Andrade — UX/UI Designer · Product Design",
    description:
      "Casos de UX/UI y Product Design en productos digitales, con IA aplicada al proceso de diseño.",
    locale: "es_AR",
    siteName: "Iván Andrade — UX/UI Designer · Product Design",
  },
  twitter: {
    card: "summary",
    title: "Iván Andrade — UX/UI Designer · Product Design",
    description:
      "Casos de UX/UI y Product Design en productos digitales, con IA aplicada al proceso de diseño.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
