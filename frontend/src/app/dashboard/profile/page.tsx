"use client";

import { useState } from "react";

export default function ProfilePage() {
  const [form, setForm] = useState({
    name: "Hadji",
    email: "hadji@example.com",
    avatar: "/default-avatar.png", // image par défaut
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Quand on choisit une nouvelle image
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setForm({ ...form, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profil mis à jour : " + JSON.stringify(form, null, 2));
    // 👉 Plus tard : envoyer les infos + avatar au backend
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Modifier mon profil</h1>

      {/* Avatar */}
      <div className="flex flex-col items-center mb-6">
        <img
          src={form.avatar}
          alt="Avatar"
          className="w-24 h-24 rounded-full border object-cover mb-2"
        />
        <label className="bg-gray-200 px-3 py-1 rounded cursor-pointer hover:bg-gray-300">
          Changer avatar
          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarChange}
            className="hidden"
          />
        </label>
      </div>

      {/* Formulaire */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Nom"
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 border rounded"
          placeholder="Email"
        />

        <button
          type="submit"
          className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full"
        >
          Sauvegarder
        </button>
      </form>
    </div>
  );
}
