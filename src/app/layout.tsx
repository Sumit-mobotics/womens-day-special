import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Women's Day 💐",
  description: "A special Women's Day experience just for you",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
