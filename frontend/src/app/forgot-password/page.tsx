"use client";

import { useState } from "react";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 👉 Ici tu enverras une requête à ton API pour envoyer l'email de reset
    console.log("Demande de réinitialisation pour :", email);
    setSubmitted(true);
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6">
        <h1 className="text-2xl font-bold text-center text-emerald-600">
          Réinitialiser le mot de passe
        </h1>
        <p className="mt-2 text-center text-gray-600 text-sm">
          Entrez votre adresse email, nous vous enverrons un lien pour réinitialiser votre mot de passe.
        </p>

        {submitted ? (
          <p className="mt-6 text-center text-emerald-600 font-medium">
            ✅ Un email de réinitialisation vous a été envoyé.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <input
              type="email"
              required
              placeholder="Votre email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-3 py-2"
            />
            <button
              type="submit"
              className="w-full bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700"
            >
              Envoyer le lien de réinitialisation
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm">
          <a href="/signin" className="text-emerald-600 hover:underline">
            🔙 Retour à la connexion
          </a>
        </p>
      </div>
    </section>
  );
}
