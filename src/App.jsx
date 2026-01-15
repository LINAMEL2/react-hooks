import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "Un voleur infiltre les rêves.",
      posterURL: "https://m.media-amazon.com/images/I/51s8xHUN-XL._AC_.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Voyage spatial et émotionnel.",
      posterURL: "https://m.media-amazon.com/images/I/71n58Y7J9EL._AC_SY679_.jpg",
      rating: 5,
    },
    {
      title: "Joker",
      description: "La descente dans la folie.",
      posterURL: "https://m.media-amazon.com/images/I/71Y3KjGJzNL._AC_SY679_.jpg",
      rating: 4,
    },
    {
      title: "Avengers",
      description: "Les héros sauvent le monde.",
      posterURL: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_SY679_.jpg",
      rating: 4,
    },
    {
      title: "The Dark Knight",
      description: "Batman contre le Joker.",
      posterURL: "https://m.media-amazon.com/images/I/51EbJjlLg1L._AC_.jpg",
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
  });

  const addMovie = () => {
    if (!newMovie.title) return;
    setMovies([...movies, newMovie]);
    setNewMovie({ title: "", description: "", posterURL: "", rating: 0 });
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(titleFilter.toLowerCase()) &&
      movie.rating >= ratingFilter
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-4xl text-white font-bold text-center mb-6">
        Movie App
      </h1>

      <Filter
        setTitleFilter={setTitleFilter}
        setRatingFilter={setRatingFilter}
      />

      {/* AJOUT FILM */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <input
          className="px-3 py-2 rounded"
          placeholder="Titre"
          value={newMovie.title}
          onChange={(e) =>
            setNewMovie({ ...newMovie, title: e.target.value })
          }
        />
        <input
          className="px-3 py-2 rounded"
          placeholder="Description"
          value={newMovie.description}
          onChange={(e) =>
            setNewMovie({ ...newMovie, description: e.target.value })
          }
        />
        <input
          className="px-3 py-2 rounded"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={(e) =>
            setNewMovie({ ...newMovie, posterURL: e.target.value })
          }
        />
        <input
          type="number"
          min="0"
          max="5"
          className="px-3 py-2 rounded w-24"
          placeholder="Note"
          value={newMovie.rating}
          onChange={(e) =>
            setNewMovie({ ...newMovie, rating: Number(e.target.value) })
          }
        />
        <button
          onClick={addMovie}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Ajouter
        </button>
      </div>

      <MovieList movies={filteredMovies} />
    </div>
  );
}

export default App;
