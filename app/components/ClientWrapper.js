"use client";

import { useState } from "react";
import Search from "./Search";
import PokemonCard from "./PokemonCard";
import StartChart from "./StartChart";

export default function ClientWrapper({ data }) {
  const [query, setQuery] = useState("");

  const filtered = data.filter((p) => p.name.includes(query));

  return (
    <div className="w-full space-y-8">
      <div className="mb-6">
        <Search onSearch={setQuery} />
      </div>

      <div className="grid grid-cols-3 gap-6 w-full">
        {filtered.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg">No Pokémon found. Try a different search.</p>
        </div>
      )}

      {filtered.length === 1 && (
        <div className="w-full mt-12 p-8 bg-zinc-900 rounded-lg border border-gray-700">
          <h3 className="text-3xl font-bold text-white mb-8">Stats Chart</h3>
          <div className="w-full h-96">
            <StartChart pokemon={filtered[0]} />
          </div>
        </div>
      )}
    </div>
  );
}