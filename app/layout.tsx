import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "US-headquartered AI training platforms, with California extracted",
  description:
    "Directory of US-headquartered AI training platforms, with California extracted, and a five-platform comparison.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
