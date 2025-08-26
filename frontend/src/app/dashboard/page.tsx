"use client";

import Link from "next/link";

export default function DashboardHome() {
  return (
    <div className="p-6">
      {/* Carte de bienvenue */}
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <h1 className="text-2xl font-bold">Bonjour Hadji 👋</h1>
        <p className="text-gray-600">Bienvenue sur ton espace client</p>
      </div>

      {/* Statistiques rapides */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <Link href="/dashboard/reservations">
          <div className="bg-blue-100 p-4 rounded-xl shadow hover:shadow-md cursor-pointer">
            <h2 className="text-lg font-semibold">Réservations</h2>
            <p className="text-gray-600">Voir mes réservations</p>
          </div>
        </Link>

        <Link href="/dashboard/favorites">
          <div className="bg-pink-100 p-4 rounded-xl shadow hover:shadow-md cursor-pointer">
            <h2 className="text-lg font-semibold">Favoris</h2>
            <p className="text-gray-600">Voir mes favoris</p>
          </div>
        </Link>

        <Link href="/dashboard/notifications">
          <div className="bg-yellow-100 p-4 rounded-xl shadow hover:shadow-md cursor-pointer">
            <h2 className="text-lg font-semibold">Notifications</h2>
            <p className="text-gray-600">Voir mes notifications</p>
          </div>
        </Link>

        <Link href="/dashboard/profile">
          <div className="bg-green-100 p-4 rounded-xl shadow hover:shadow-md cursor-pointer">
            <h2 className="text-lg font-semibold">Modifier profil</h2>
            <p className="text-gray-600">Gérer mes informations</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
