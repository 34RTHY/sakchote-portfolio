import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/config";
import { themes, defaultTheme } from "@/data/themes";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StructuredData from "@/components/StructuredData";
import ScrollMemory from "@/components/ScrollMemory";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: `${siteConfig.fullName} | ${siteConfig.title}`,
  description: siteConfig.summary,
  icons: { icon: "/favicon.svg" },
  alternates: {
    types: { "text/plain": [{ url: "/llms.txt", title: "llms.txt" }] },
  },
};

export const viewport: Viewport = { themeColor: "#131211" };

// Applies the saved persona before first paint, so there is no flash of the default theme.
const themeScript = `try{var t=localStorage.getItem("persona");if(${JSON.stringify(
  themes.map((t) => t.id)
)}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme={defaultTheme} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className={`${archivo.variable} font-sans antialiased min-h-screen`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-accent focus:text-accent-ink focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <div aria-hidden="true" className="curtain"><i /><i /><i /></div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StructuredData />
        <ScrollMemory />
      </body>
    </html>
  );
}
