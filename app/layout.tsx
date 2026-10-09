import type { Metadata } from "next";
import { Archivo, Manrope } from "next/font/google";
import "./globals.css";
import { SiteChrome } from "./components/SiteChrome";

// The export shipped Archivo 300–700 and Manrope 300–600 as bundled woff2.
// Both are variable fonts, so a single axis-spanning file covers every weight
// the page uses. Inline styles reference these through the CSS variables.
const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "[Company Name] — Building More Than Homes",
  description:
    "[Company Name] builds custom residential homes across Adelaide. Thoughtfully designed. Precisely built.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${manrope.variable} antialiased`}
    >
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
