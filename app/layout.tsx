import "./globals.css";
import type { Metadata, Viewport } from "next";
import site from "@/data/site.json";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header.client";

export const metadata: Metadata = {
  metadataBase: new URL("https://Furniture.elixflare.com"),
  title: {
    default: "Furniture Elixflare — Warm, Modern Furniture in Port Elizabeth",
    template: "%s | Furniture Elixflare",
  },
  description:
    "Showroom of warm, modern furniture in Gqeberha (Port Elizabeth). Solid woods, modular sofas, delivery & assembly across Eastern Cape.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://Furniture.elixflare.com",
    title: "Furniture Elixflare",
    description: "Warm, modern furniture in Port Elizabeth (Gqeberha).",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Furniture Elixflare",
    description: "Warm, modern furniture in Port Elizabeth (Gqeberha).",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
    shortcut: "/favicon.ico",
    apple: [{ url: "/icons/icon-192.png", sizes: "192x192" }],
  },
};

export const viewport: Viewport = {
  themeColor: site.theme.brand,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr">
        <body
          style={{
            // CSS variables for theming from JSON
            ["--brand" as any]: site.theme.brand,
            ["--accent" as any]: site.theme.accent,
            ["--bg" as any]: site.theme.bg,
            ["--fg" as any]: site.theme.fg,
          }}
          className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
