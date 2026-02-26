import type { Metadata } from "next";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./globals.css";
import Nav from "@/components/Nav";

export const metadata: Metadata = {
  title: "Sense gt ERP",
  description: "Lightweight sales-to-ERP order flow dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#f8fafc] text-[#0f172a]">
        <div className="min-h-screen flex flex-col">
          <Nav />
          <main className="mx-auto flex w-full max-w-5xl flex-1 px-4 py-4 sm:px-6 sm:py-6">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
