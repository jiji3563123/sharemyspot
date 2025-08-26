"use client";
import { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (filters: { type: string; location: string }) => void }) {
  const [type, setType] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = () => {
    onSearch({ type, location });
  };

  return (
    <section
      id="search-section"
      className="relative h-[500px] flex items-center justify-center"
      style={{
        backgroundImage: "url('/hero.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="bg-white shadow-lg rounded-lg p-4 flex gap-4 items-center">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Tous types</option>
          <option>Appartement</option>
          <option>Bureau</option>
          <option>Salle de réunion</option>
          <option>Jardin</option>
          <option>Place de parking</option>
          <option>Salle d'événement</option>
        </select>

        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Où voulez-vous rechercher ?"
          className="flex-1 border rounded-lg px-3 py-2"
        />

        <button
          onClick={handleSearch}
          className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600"
        >
          Rechercher
        </button>
      </div>
    </section>
  );
}
