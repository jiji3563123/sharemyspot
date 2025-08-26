"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";

type User = {
  id?: string;
  name?: string;
  email?: string;
  avatar?: string;
};

export default function DashboardHeader() {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [notifications] = useState([
    { id: 1, text: "Nouvelle réservation confirmée", read: false },
    { id: 2, text: "Votre profil a été mis à jour", read: true },
    { id: 3, text: "Nouveau message reçu", read: false },
  ]);
  const menuRef = useRef<HTMLDivElement>(null);

  // ✅ calcul du nombre de notifications non lues
  const unreadCount = notifications.filter((n) => !n.read).length;

  // Charger l'info utilisateur (stockée au signin)
  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) setUser(JSON.parse(stored));
    } catch {
      // ignore
    }
  }, []);

  // Fermer le menu au clic extérieur ou ESC
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/signin");
  };

  const avatarSrc = user?.avatar || "/default-avatar.png";
  const displayName = user?.name || "Utilisateur";

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo / titre */}
        <button
          onClick={() => router.push("/dashboard")}
          className="text-xl font-bold text-emerald-600 hover:opacity-80"
          aria-label="Aller au tableau de bord"
        >
          ShareMySpot
        </button>

        {/* Notifications + Avatar */}
        <div className="flex items-center gap-6">
          {/* Icône Notifications */}
          <div className="relative cursor-pointer">
            <Bell className="w-6 h-6 text-gray-700" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-0.5">
                {unreadCount}
              </span>
            )}
          </div>

          {/* Avatar + menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setMenuOpen((v) => !v)}
              className="flex items-center gap-3 focus:outline-none"
              aria-haspopup="menu"
              aria-expanded={menuOpen}
            >
              <span className="hidden sm:block text-sm text-gray-700">
                Bonjour, <span className="font-medium">{displayName}</span>
              </span>
              <img
                src={avatarSrc}
                alt="Avatar"
                className="w-10 h-10 rounded-full border object-cover"
              />
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-56 rounded-xl border bg-white shadow-lg overflow-hidden"
              >
                <div className="px-4 py-3 text-sm text-gray-600">
                  Connecté en tant que <br />
                  <span className="font-medium text-gray-900">{user?.email}</span>
                </div>
                <div className="h-px bg-gray-100" />
                <Link
                  href="/dashboard/profile"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  Mon profil
                </Link>
                <Link
                  href="/dashboard/reservations"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  Mes réservations
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="block px-4 py-2 text-sm hover:bg-gray-50"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  Paramètres
                </Link>
                <div className="h-px bg-gray-100" />
                <button
                  className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  role="menuitem"
                  onClick={handleLogout}
                >
                  Déconnexion
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
