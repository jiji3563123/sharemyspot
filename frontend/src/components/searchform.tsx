"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchForm() {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [people, setPeople] = useState("1");
  const [type, setType] = useState("");
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (date) params.set("date", date);
    if (people) params.set("people", people);
    if (type) params.set("type", type);
    router.push(`/search?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-full shadow-lg p-4 flex flex-wrap gap-3 items-center max-w-4xl mx-auto mt-6">
      <div className="flex-1 min-w-[150px]">
        <label className="text-xs font-semibold text-gray-500 block mb-1">Lieu</label>
        <input
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Paris, Lyon..."
          className="w-full outline-none px-3 py-2 rounded-full border border-gray-300"
        />
      </div>

      <div className="flex-1 min-w-[150px] border-l border-gray-200 pl-4">
        <label className="text-xs font-semibold text-gray-500 block mb-1">Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full outline-none px-3 py-2 rounded-full border border-gray-300"
        />
      </div>

      <div className="flex-1 min-w-[120px] border-l border-gray-200 pl-4">
        <label className="text-xs font-semibold text-gray-500 block mb-1">Personnes</label>
        <select value={people} onChange={(e) => setPeople(e.target.value)} className="w-full outline-none px-3 py-2 rounded-full border border-gray-300">
          <option value="1">1 personne</option>
          <option value="2">2 personnes</option>
          <option value="3">3-5 personnes</option>
          <option value="6">6+ personnes</option>
        </select>
      </div>

      <div className="flex-1 min-w-[150px] border-l border-gray-200 pl-4">
        <label className="text-xs font-semibold text-gray-500 block mb-1">Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)} className="w-full outline-none px-3 py-2 rounded-full border border-gray-300">
          <option value="">Tous types</option>
          <option value="meeting_room">Salle de réunion</option>
          <option value="shared_office">Bureau partagé</option>
          <option value="photo_studio">Studio photo</option>
          <option value="event_space">Espace événementiel</option>
          <option value="apartment">Loft / Appartement</option>
          <option value="outdoor">Espace extérieur</option>
        </select>
      </div>

      <button type="submit" className="bg-blue-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-600 transition">
        Rechercher
      </button>
    </form>
  );
}
