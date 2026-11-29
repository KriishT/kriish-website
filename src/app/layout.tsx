import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Header, Runtime } from "@/components/controls";
import "./signal.css";
import "@/components/craft.css";
import { Craft } from "@/components/Craft";
const sans = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-sans/Geist-Variable.woff2",
  weight: "100 900",
  variable: "--sans",
  display: "swap",
});
const mono = localFont({
  src: "../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2",
  weight: "100 900",
  variable: "--mono",
  preload: false,
  display: "swap",
});
const serif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
      style: "italic",
    },
  ],
  variable: "--serif",
  preload: false,
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL("https://kriisht.vercel.app"),
  title: "Kriish Tiwari · Software Engineer",
  description:
    "Software engineer, ACMT 2027 research abstract co-author, and builder of a communications platform handling 30,000+ conversations a month.",
  icons: { icon: "/favicon.svg" },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1 };
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[sans.variable, mono.variable, serif.variable].join(" ")}
    >
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        {children}
        <Runtime />
        <Craft />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Kriish Tiwari",
              url: "https://kriisht.vercel.app",
              sameAs: [
                "https://github.com/KriishT",
                "https://www.linkedin.com/in/kriishtiwari",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
