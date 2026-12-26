import "./globals.css";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Layout } from "@/components";

const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Arif Hidayat | Product Manager",
  description:
    "Product manager for pharmaceutical and healthcare systems, working across supply chain, manufacturing and applied AI at Kalbe.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="shortcut icon" href="/favicon.png" type="image/png" />
      </head>
      <body className={jakarta.className}>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
