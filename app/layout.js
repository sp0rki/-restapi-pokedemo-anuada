import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Pokémon Dashboard",
  description: "Educational demo for Web Programming",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-black via-zinc-950 to-black m-0 p-0">
        <Navbar />
        <main className="min-h-screen w-full p-8">
          {children}
        </main>
      </body>
    </html>
  );
}

