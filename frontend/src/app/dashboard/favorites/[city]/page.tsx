"use client";

import { useParams } from "next/navigation";

export default function CityFavoritesPage() {
  const params = useParams();
  const city = Array.isArray(params.city) ? params.city[0] : params.city; // ✅ on s'assure que c'est une string

  // 👉 Mock des favoris par ville
  const favorites: Record<string, { id: number; name: string; address: string; type: string }[]> = {
    paris: [
      { id: 1, name: "Espace Coworking République", address: "10 rue Oberkampf", type: "Coworking" },
      { id: 2, name: "Salle de réunion Bastille", address: "25 avenue Ledru-Rollin", type: "Salle de réunion" },
    ],
    lille: [
      { id: 3, name: "Bureau Privé Euralille", address: "15 boulevard de Turin", type: "Bureau Privé" },
    ],
    marseille: [
      { id: 4, name: "Espace Coworking Vieux-Port", address: "12 quai du Port", type: "Coworking" },
    ],
  };

  const cityFavorites = favorites[city?.toLowerCase() || ""] || [];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Favoris à {city ? city.charAt(0).toUpperCase() + city.slice(1) : ""}
      </h1>

      {cityFavorites.length === 0 ? (
        <p className="text-gray-500">Aucun favori trouvé pour {city}.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {cityFavorites.map((fav) => (
            <div
              key={fav.id}
              className="bg-white p-4 rounded-xl shadow hover:shadow-md transition cursor-pointer"
            >
              <h3 className="font-bold text-lg">{fav.name}</h3>
              <p className="text-gray-600">{fav.address}</p>
              <span className="inline-block mt-2 text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                {fav.type}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
