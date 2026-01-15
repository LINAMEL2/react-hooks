import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import MovieDetail from "./components/MovieDetail";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voleur infiltre les rêves.",
      descriptionLongue:
        "Cobb, un voleur expérimenté, vole des secrets en entrant dans les rêves de ses cibles...",
      posterURL: "https://m.media-amazon.com/images/I/51s8xHUN-XL._AC_.jpg",
      trailerURL: "https://www.youtube.com/embed/YoHD9XEInc0",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Voyage spatial et émotionnel.",
      descriptionLongue:
        "Dans un futur proche, la Terre est en crise et Cooper part à la recherche d'une nouvelle planète habitable...",
      posterURL: "https://m.media-amazon.com/images/I/71n58Y7J9EL._AC_SY679_.jpg",
      trailerURL: "https://www.youtube.com/embed/zSWdZVtXT7E",
      rating: 5,
    },
  ]);

  const [titleFilter, setTitleFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState(0);

  const [newMovie, setNewMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: 0,
    descriptionLongue: "",
    trailerURL: "",
  });

  // Ajouter un nouveau film
  const addMovie = () => {
    if (!newMovie.title) return;
    setMovies([...movies, newMovie]);
    setNewMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: 0,
      descriptionLongue: "",
      trailerURL: "",
    });
  };

  // Filtrage des films
  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <BrowserRouter>
      <Routes>
        {/* Page d'accueil */}
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-gray-900 p-6">
              <h1 className="text-4xl text-white font-bold text-center mb-8">
                🎬 Movie App
              </h1>

              {/* Filtrage */}
              <Filter
                setTitleFilter={setTitleFilter}
                setRatingFilter={setRatingFilter}
              />

              {/* Formulaire ajout de film */}
              <div className="flex flex-wrap justify-center gap-3 mb-10">
                <input
                  type="text"
                  placeholder="Titre"
                  className="px-3 py-2 rounded w-40"
                  value={newMovie.title}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, title: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Description courte"
                  className="px-3 py-2 rounded w-60"
                  value={newMovie.description}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, description: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Description longue"
                  className="px-3 py-2 rounded w-60"
                  value={newMovie.descriptionLongue}
                  onChange={(e) =>
                    setNewMovie({
                      ...newMovie,
                      descriptionLongue: e.target.value,
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="Poster URL"
                  className="px-3 py-2 rounded w-60"
                  value={newMovie.posterURL}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, posterURL: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Lien trailer YouTube"
                  className="px-3 py-2 rounded w-60"
                  value={newMovie.trailerURL}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, trailerURL: e.target.value })
                  }
                />
                <input
                  type="number"
                  min="0"
                  max="5"
                  placeholder="Note"
                  className="px-3 py-2 rounded w-24"
                  value={newMovie.rating}
                  onChange={(e) =>
                    setNewMovie({ ...newMovie, rating: Number(e.target.value) })
                  }
                />
                <button
                  onClick={addMovie}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                >
                  Ajouter
                </button>
              </div>

              {/* Liste des films */}
              <MovieList movies={filteredMovies} />
            </div>
          }
        />

        {/* Page détails du film */}
        <Route path="/movie/:title" element={<MovieDetail movies={movies} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
