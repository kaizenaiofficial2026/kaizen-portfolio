import "./globals.css";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata = {
  title: "Kaizen AI",
  description:
    "Kaizen AI builds AI agents and workflow automation systems for modern businesses."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=satoshi@400;500;600;700&f[]=general-sans@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-obsidian text-slate antialiased">
        <div className="noise-overlay" />
        <div className="relative min-h-screen">
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
