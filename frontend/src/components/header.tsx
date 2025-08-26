"use client";
import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-blue-600">ShareMySpot</Link>

        <nav className="hidden md:flex items-center gap-8 text-gray-700">
          <Link href="/">Accueil</Link>
          <Link href="/#search-section">Rechercher</Link>
          <Link href="/host">Proposer un espace</Link>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/signin" className="px-4 py-2 rounded-full border border-blue-500 text-blue-500">Se connecter</Link>
          <Link href="/signup" className="bg-blue-500 text-white px-4 py-2 rounded-full">S’inscrire</Link>
        </div>
      </div>
    </header>
  );
}
