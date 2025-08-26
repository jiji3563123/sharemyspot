'use client';

import { useState, ChangeEvent, FormEvent } from 'react';

export default function HostPage() {
  const [formData, setFormData] = useState({
    titre: '',
    typeEspace: 'Tous types',
    description: '',
    adresse: '',
    ville: '',
    codePostal: '',
    photos: [] as File[],
    prix: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      setFormData(prev => ({ ...prev, photos: Array.from(files) }));
    }
  };

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.titre) errs.titre = 'Le titre est obligatoire';
    if (!formData.typeEspace) errs.typeEspace = 'Le type est obligatoire';
    if (!formData.description) errs.description = 'La description est obligatoire';
    if (!formData.adresse) errs.adresse = 'L\'adresse est obligatoire';
    if (!formData.ville) errs.ville = 'La ville est obligatoire';
    if (!formData.codePostal) errs.codePostal = 'Le code postal est obligatoire';
    if (!formData.prix || Number(formData.prix) <= 0) errs.prix = 'Le prix doit être un nombre positif';
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      alert('Formulaire prêt à être envoyé au backend:\n' + JSON.stringify(formData, null, 2));
      // TODO: envoyer au backend plus tard
    }
  };

  return (
    <main className="max-w-3xl mx-auto p-6 font-sans">
      <h1 className="text-3xl font-semibold mb-8 text-center">Proposer un espace</h1>
      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Titre */}
        <div>
          <label htmlFor="titre" className="block text-sm font-medium text-gray-700 mb-1">Titre</label>
          <input
            type="text"
            name="titre"
            id="titre"
            value={formData.titre}
            onChange={handleChange}
            className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
              ${errors.titre ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Ex : Bel espace cosy au centre-ville"
          />
          {errors.titre && <p className="mt-1 text-sm text-red-600">{errors.titre}</p>}
        </div>

        {/* Type d'espace */}
        <div>
          <label htmlFor="typeEspace" className="block text-sm font-medium text-gray-700 mb-1">
            Type d'espace
          </label>
          <select
            id="typeEspace"
            name="typeEspace"
            value={formData.typeEspace}
            onChange={handleChange}
            className="block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
          >
            <option>Tous types</option>
            <option>Appartement</option>
            <option>Bureau</option>
            <option>Salle de réunion</option>
            <option>Jardin</option>
            <option>Place de parking</option>
            <option>Salle d'événement</option>
          </select>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
              ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="Décrivez votre espace, ses atouts et commodités"
          />
          {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
        </div>

        {/* Adresse */}
        <div>
          <label htmlFor="adresse" className="block text-sm font-medium text-gray-700 mb-1">Adresse</label>
          <input
            type="text"
            name="adresse"
            id="adresse"
            value={formData.adresse}
            onChange={handleChange}
            className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
              ${errors.adresse ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="123 rue Exemple"
          />
          {errors.adresse && <p className="mt-1 text-sm text-red-600">{errors.adresse}</p>}
        </div>

        {/* Ville et Code Postal en flex */}
        <div className="flex space-x-4">
          <div className="flex-1">
            <label htmlFor="ville" className="block text-sm font-medium text-gray-700 mb-1">Ville</label>
            <input
              type="text"
              name="ville"
              id="ville"
              value={formData.ville}
              onChange={handleChange}
              className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
                ${errors.ville ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="Paris"
            />
            {errors.ville && <p className="mt-1 text-sm text-red-600">{errors.ville}</p>}
          </div>

          <div className="w-32">
            <label htmlFor="codePostal" className="block text-sm font-medium text-gray-700 mb-1">Code postal</label>
            <input
              type="text"
              name="codePostal"
              id="codePostal"
              value={formData.codePostal}
              onChange={handleChange}
              className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
                ${errors.codePostal ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="75000"
            />
            {errors.codePostal && <p className="mt-1 text-sm text-red-600">{errors.codePostal}</p>}
          </div>
        </div>

        {/* Photos */}
       <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Photos (max 10)</label>

        <label
          htmlFor="photos"
          className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-md p-6 text-gray-500 hover:border-red-600 hover:text-red-600 transition"
        >
          {/* Icône upload */}
          <svg
            className="w-12 h-12 mb-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2m-6-8v8m0 0l-3-3m3 3l3-3" />
          </svg>
          <span>Cliquer pour ajouter des photos ou glisser-déposer</span>
          <input
            id="photos"
            type="file"
            multiple
            accept="image/*"
            onChange={handlePhotoUpload}
            className="hidden"
          />
        </label>

        {formData.photos.length > 0 && (
          <p className="mt-2 text-sm text-gray-700">
            {formData.photos.length} fichier{formData.photos.length > 1 ? 's' : ''} sélectionné{formData.photos.length > 1 ? 's' : ''}
          </p>
        )}
        </div>


        {/* Prix */}
        <div>
          <label htmlFor="prix" className="block text-sm font-medium text-gray-700 mb-1">Prix par jour (€)</label>
          <input
            type="number"
            name="prix"
            id="prix"
            value={formData.prix}
            onChange={handleChange}
            className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
              ${errors.prix ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="50"
            min={1}
          />
          {errors.prix && <p className="mt-1 text-sm text-red-600">{errors.prix}</p>}
        </div>

        {/* Bouton envoyer */}
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-md transition"
        >
          Envoyer
        </button>
      </form>
    </main>
  );
}
