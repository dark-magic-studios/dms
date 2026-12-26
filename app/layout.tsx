import type { Metadata } from "next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "@fontsource/jetbrains-mono/latin-300.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "@fontsource/jetbrains-mono/latin-700.css";
import "./globals.css";
import "./landing.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://darkmagicstudios.com"),
  title: {
    default: "Dark Magic Studios: developer tools and a wrestling game",
    template: "%s",
  },
  description:
    "A ghost studio that makes developer tools and one wrestling game. Gitmoire, Hocus, Signum, Dark Magic Themes, Booker Blitz, and Hextab on the way.",
  openGraph: {
    title: "Dark Magic Studios: developer tools and a wrestling game",
    description:
      "A ghost studio that makes developer tools and one wrestling game.",
    url: "/",
    siteName: "Dark Magic Studios",
    type: "website",
  },
  icons: [{ rel: "icon", url: "/vector.ico" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
