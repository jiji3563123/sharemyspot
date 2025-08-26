"use client";

export default function ReservationsPage() {
  // 👉 Pour l’instant, données en dur (mock). Plus tard, on les chargera depuis la BDD
  const reservations = [
    {
      id: 1,
      espace: "Salle de réunion A",
      date: "2025-08-21",
      heure: "10h00 - 12h00",
      statut: "Confirmée",
    },
    {
      id: 2,
      espace: "Bureau Privé 3",
      date: "2025-08-25",
      heure: "14h00 - 18h00",
      statut: "En attente",
    },
    {
      id: 3,
      espace: "Open Space Coworking",
      date: "2025-09-01",
      heure: "9h00 - 17h00",
      statut: "Annulée",
    },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Mes Réservations</h1>

      <div className="grid gap-4">
        {reservations.map((res) => (
          <div
            key={res.id}
            className="bg-white p-4 rounded-xl shadow hover:shadow-md transition"
          >
            <h2 className="text-lg font-semibold">{res.espace}</h2>
            <p className="text-gray-600">
              📅 {res.date} | ⏰ {res.heure}
            </p>
            <p
              className={`mt-2 font-medium ${
                res.statut === "Confirmée"
                  ? "text-green-600"
                  : res.statut === "Annulée"
                  ? "text-red-600"
                  : "text-yellow-600"
              }`}
            >
              {res.statut}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
