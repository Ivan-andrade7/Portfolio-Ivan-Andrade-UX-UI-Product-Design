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
    title: "Iván Andrade — Product Designer UX/UI",
    description:
      "Diseño productos digitales y los construyo con IA, desde el primer flujo hasta webs y sistemas publicados.",
    locale: "es_AR",
    siteName: "Iván Andrade — Product Designer",
    images: [{ url: "/brand/compartir-portfolio.png", width: 1200, height: 630, alt: "Iván Andrade, Product Designer UX/UI. Diseño productos digitales y los llevo a la web." }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/brand/compartir-portfolio.png"],
    title: "Iván Andrade — Product Designer UX/UI",
    description:
      "Diseño productos digitales y los construyo con IA, desde el primer flujo hasta webs y sistemas publicados.",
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
