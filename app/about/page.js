export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto p-8 bg-zinc-900 rounded-lg border border-gray-700 shadow-xl">
      <h1 className="text-4xl font-bold mb-6 text-white">About This Project</h1>

      <p className="mb-6 text-gray-300 leading-relaxed">
        This website was created as a performance task for the Web Programming course. Its main goal
        is to demonstrate how to fetch and render API data using <span className="font-semibold text-white">Next.js App Router</span> with Tailwind CSS.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Pokémon Overview</h2>
      <p className="mb-6 text-gray-300 leading-relaxed">
        Pokémon (short for Pocket Monsters) is a popular game franchise developed by Nintendo. It
        features fictional creatures that players can collect, train, and battle. Since its debut in
        1996, Pokémon has expanded into trading cards, animation, and media worldwide.
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4 text-white">API Source</h2>
      <p className="mb-4 text-gray-300 leading-relaxed">
        All Pokémon information displayed in this application comes from the open REST API:
        <br />
        <a
          href="https://pokeapi.co/"
          target="_blank"
          className="text-blue-400 underline hover:text-blue-300 transition-colors inline-block mt-2"
        >
          https://pokeapi.co/
        </a>
      </p>

      <h2 className="text-2xl font-bold mt-8 mb-4 text-white">Important Note</h2>
      <p className="mb-6 text-gray-300 leading-relaxed">
        This website is intended solely for educational demonstration. No commercial usage is
        intended, and all Pokémon data & assets belong to their respective copyright owners.
      </p>

      <p className="text-sm text-gray-500 mt-8 pt-6 border-t border-gray-700">
        © {new Date().getFullYear()} Web Programming — Demo Application
      </p>
    </div>
  );
}