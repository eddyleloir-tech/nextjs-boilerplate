export const metadata = {
  title: "Promprom - Promenades de chiens",
  description: "Promprom promène votre chien.",
};

export default function Promprom() {
  return (
    <main lang="fr" className="min-h-screen bg-green-50 text-gray-900">
      <section className="bg-green-700 px-6 py-16 text-center text-white">
        <h1 className="text-5xl font-bold">Promprom</h1>
        <p className="mt-4 text-xl">Les promenades de votre chien</p>
      </section>

      <section className="mx-auto max-w-xl space-y-4 px-6 py-10">
        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-2xl font-semibold">🐕 Des promenades</h2>
          <p className="mt-2">
            Votre chien sort et se dépense, même quand vous n'avez pas le temps.
          </p>
        </div>
        <div className="rounded-xl bg-white p-6 shadow">
          <h2 className="text-2xl font-semibold">📋 Un bilan chaque mois</h2>
          <p className="mt-2">
            Recevez par email le résumé des promenades de votre compagnon.
          </p>
        </div>
      </section>
    </main>
  );
}
