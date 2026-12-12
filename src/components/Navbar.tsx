"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  // Pages are exported with a trailing slash ("/about/"), the links are written without one.
  const pathname = usePathname().replace(/\/$/, "");
  // On a phone the four links do not fit beside the name, so they drop to a row of their own.
  return (
    <nav className="w-full flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 sm:px-6 py-3 sm:py-4 bg-black shadow-lg fixed top-0 left-0 z-50">
      <Link href="/" className="text-2xl font-extrabold bg-gradient-to-r from-[#5f5fff] via-[#a259ff] to-[#5f5fff] bg-clip-text text-transparent tracking-tight hover:scale-105 transition-transform">Cognify</Link>
      <div className="flex flex-wrap gap-x-4 sm:gap-x-6 gap-y-1 text-base sm:text-lg font-semibold">
        {navLinks.map(link => (
          <Link
            key={link.href}
            href={link.href}
            className={`whitespace-nowrap text-white hover:text-[#5f5fff] transition-colors ${pathname === link.href ? "underline underline-offset-8 text-[#5f5fff]" : ""}`}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
