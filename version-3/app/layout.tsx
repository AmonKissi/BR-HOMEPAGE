import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../styles/globals.css";

const title = "Build & Run — Your next website starts here";
const description = "Bring your business online. Explore Build & Run’s website development, design and hosting platform.";

export const metadata: Metadata = {
  metadataBase: new URL("https://buildandrun.net"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, type: "website", url: "/", siteName: "Build & Run" },
  twitter: { card: "summary_large_image", title, description },
  icons: { icon: "/favicon.ico", apple: "/apple-touch-icon.png" },
};

export const viewport: Viewport = { themeColor: "#0b1120", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
