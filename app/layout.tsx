import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CircuFuel",
  description: "Verified alternative fuel sourcing for Dangote Cement"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
