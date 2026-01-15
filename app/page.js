import Navbar from "./components/Navbar";
import ClientWrapper from "./components/ClientWrapper";

async function fetchPokemon(limit = 20) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
  const list = await res.json();

  const detailed = await Promise.all(
    list.results.map(async (p) => {
      const res = await fetch(p.url);
      return res.json();
    })
  );

  return detailed;
}

export default async function Page() {
  const data = await fetchPokemon(12);

  return (
    <main className="w-full space-y-8">
      <div className="text-center mb-8">
        <h1 className="text-5xl font-bold text-white mb-2">Pokémon Dashboard</h1>
        <p className="text-gray-400 text-lg">Explore and discover Pokémon stats and information</p>
      </div>
      <ClientWrapper data={data} />
    </main>
  );
}