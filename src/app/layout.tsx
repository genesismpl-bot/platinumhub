import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Post Generator",
  description: "Generate Pinterest & Reddit posts for affiliate products",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-950 text-gray-100 min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
