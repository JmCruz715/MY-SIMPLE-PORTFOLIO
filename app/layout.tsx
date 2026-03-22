import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import "./globals.css";

export const metadata: Metadata = {
  title: "Siegfried Sama - Portfolio",
  description: "Portfolio - Developer & Designer",
  authors: [{ name: "Siegfried Sama" }],
  openGraph: {
    title: "Siegfried Sama - Portfolio",
    description: "Portfolio - Developer & Designer",
    images: ["https://imgur.com/5e5eBdd.jpg"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siegfried Sama - Portfolio",
    description: "Portfolio - Developer & Designer",
    images: ["https://imgur.com/5e5eBdd.jpg"],
  },
  icons: {
    icon: "https://imgur.com/5e5eBdd.jpg",
    shortcut: "https://imgur.com/5e5eBdd.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
