"use client";
import { useState } from "react";

export default function PokemonCard({ pokemon }) {
  const [showStats, setShowStats] = useState(false);

  return (
    <div className="border border-gray-700 rounded-lg shadow-lg p-4 bg-zinc-900 hover:bg-zinc-800 transition-colors">
      <img src={pokemon.sprites.front_default} className="h-24 mx-auto" />
      
      <h3 className="text-lg font-semibold text-center capitalize text-white">
        {pokemon.name}
      </h3>
      
      <p className="text-center text-sm text-gray-400">
        Type: {pokemon.types.map(t => t.type.name).join(", ")}
      </p>

      <button
        onClick={() => setShowStats(!showStats)}
        className="mt-2 px-3 py-1 bg-slate-700 hover:bg-slate-600 text-white rounded w-full transition-colors"
      >
        {showStats ? "Hide Stats" : "Show Stats"}
      </button>

      {showStats && (
        <ul className="mt-2 text-sm text-gray-300">
          {pokemon.stats.map((s) => (
            <li key={s.stat.name} className="py-1 border-b border-gray-700 last:border-b-0">
              <span className="text-gray-400">{s.stat.name}:</span> <span className="text-yellow-400">{s.base_stat}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}