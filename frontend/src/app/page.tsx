import SearchBar from "@/components/searchbar";

export default function HomePage() {
  return (
    <section className="max-w-7xl mx-auto px-6">
      <div className="text-center mt-12">
        <h1 className="text-4xl font-bold">Trouvez l’espace parfait</h1>
        <p className="mt-4 text-gray-600">Appartements, bureaux, salles, et plus encore…</p>
      </div>

      <div className="mt-8">
        <SearchBar />
      </div>
    </section>
  );
}
