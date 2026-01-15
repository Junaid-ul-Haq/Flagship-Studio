"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const linkClass = (path: string) =>
    pathname === path
      ? "text-white font-semibold border-b-2 border-white"
      : "text-gray-300 hover:text-white";

  return (
    <nav className="w-full bg-black border-b border-gray-700">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-28 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="/Flagship-media-logo.png"
              alt="Flagship Logo"
              width={160}
              height={60}
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-10 text-base">
            <Link href="/" className={linkClass("/")}>
              Flagship
            </Link>
            <Link href="/studio" className={linkClass("/studio")}>
              Studio
            </Link>
            <Link href="/cources" className={linkClass("/courses")}>
              Courses
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-3xl text-gray-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-black border-t border-gray-700">
          <div className="flex flex-col space-y-6 px-6 py-6 text-base font-medium text-white">
            <Link href="/" onClick={() => setMenuOpen(false)}>
              Flagship
            </Link>
            <Link href="/studio" onClick={() => setMenuOpen(false)}>
              Studio
            </Link>
            <Link href="/cources" onClick={() => setMenuOpen(false)}>
              Courses
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
