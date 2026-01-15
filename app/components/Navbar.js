"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full p-6 bg-gradient-to-r from-black via-black to-zinc-900 text-white border-b border-gray-800 shadow-lg">
      <div className="flex justify-between items-center px-6">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Pokémon Dashboard</h1>
        <div className="space-x-6">
          <Link
            href="/"
            className="hover:text-blue-400 transition-colors font-medium"
          >
            Home
          </Link>

          <Link
            href="/about"
            className="hover:text-blue-400 transition-colors font-medium"
          >
            About
          </Link>
        </div>
      </div>
    </nav>
  );
}