import type { Metadata } from "next";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "@fontsource/cinzel/latin-400.css";
import "@fontsource/cinzel/latin-500.css";
import "@fontsource/cinzel/latin-700.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "@fontsource/manrope/latin-300.css";
import "@fontsource/manrope/latin-400.css";
import "@fontsource/manrope/latin-500.css";
import "@fontsource/manrope/latin-600.css";
import "@fontsource/jetbrains-mono/latin-400.css";
import "@fontsource/jetbrains-mono/latin-500.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://darkmagicstudios.com"),
  title: {
    default: "Dark Magic Studios — apps, tools & software",
    template: "%s",
  },
  description:
    "A small independent studio building developer tools, apps, and game systems. Hocus and Vitreus in development, Signum free in your browser, Hextab and Pulsebook on the way.",
  openGraph: {
    title: "Dark Magic Studios — apps, tools & software",
    description:
      "A small independent studio building developer tools, apps, and game systems.",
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
    <html lang="en">
      <body>
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
