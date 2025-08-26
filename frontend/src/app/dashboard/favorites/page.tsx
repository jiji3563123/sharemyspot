"use client";

import Link from "next/link";

export default function FavoritesPage() {
  // 👉 Collections de villes (mock temporaire)
  const cities = ["Paris", "Lille", "Marseille"];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Mes Favoris ⭐</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {cities.map((city) => (
          <Link key={city} href={`/dashboard/favorites/${city.toLowerCase()}`}>
            <div className="bg-white p-6 rounded-xl shadow hover:shadow-md transition cursor-pointer text-center">
              <h2 className="text-xl font-semibold">{city}</h2>
              <p className="text-gray-500 mt-2">Voir mes favoris à {city}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
