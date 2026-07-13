export default function Home() {

  const assets = 62000;
  const debts = 38000;
  const netWorth = assets - debts;

  return (
    <main className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-3xl font-bold mb-6">
        💰 Dashboard Financier
      </h1>

      {/* Résumé */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Valeur nette</h2>
          <p className="text-2xl font-bold text-green-600">
            {netWorth.toLocaleString()} $
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Actifs</h2>
          <p className="text-2xl font-bold">
            {assets.toLocaleString()} $
          </p>
        </div>

        <div className="bg-white p-4 rounded-xl shadow">
          <h2 className="text-gray-500">Dettes</h2>
          <p className="text-2xl font-bold text-red-600">
            {debts.toLocaleString()} $
          </p>
        </div>

      </div>

      {/* Résumé simple */}
      <div className="mt-8 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-2">
          📊 Résumé
        </h2>

        <p className="text-gray-600">
          Tu as une valeur nette de{" "}
          <span className="font-bold">
            {netWorth.toLocaleString()} $
          </span>
        </p>

      </div>

    </main>
  );
}