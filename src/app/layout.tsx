import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Cognify",
  description:
    "Hands-free assistive technology that lets people with mobility impairments control devices with brain activity.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white overflow-x-hidden">
        <Navbar />
        <div className="pt-24 min-h-screen w-full overflow-y-auto">{children}</div>
      </body>
    </html>
  );
}
