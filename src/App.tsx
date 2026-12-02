import { useEffect, useState } from "react";
import Dialog from "./components/layout/Dialog";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import MovieGrid from "./components/layout/MovieGrid";
import Sidebar from "./components/layout/Sidebar";
import { getPopularMovies } from "./services/api";
import type { Movie } from "./types/types";

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPopularMovies()
      .then((data) => {
        console.log("Filmes carregados:", data);
        setMovies(data);
      })
      .catch((err) => {
        console.error("Erro na API:", err);
        setError("Falha ao buscar filmes. Verifique o token no .env.");
      })
      .finally(() => setLoading(false));
  }, []);

  console.log(movies);
  
  if (loading) return <p>Carregando filmes...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <Header />

      <div className="flex flex-col md:flex-row md:items-start gap-6 py-8 px-4 lg:px-10">
        <Sidebar />

        <main className="flex flex-1 flex-col justify-between md:justify-start flex-wrap gap-4 pt-8 overflow-y-auto">
          <p>Filmes encontrados: 8</p>

          <MovieGrid />
        </main>

        <Dialog numberOfFilms={3} />
      </div>

      <Footer />
    </div>
  );
}

export default App;
