import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link to={`/movie/${movie.title}`}>
      <div className="bg-gray-800 text-white rounded-xl shadow-lg overflow-hidden w-64 hover:scale-105 transition transform duration-200">
        <img
          src={movie.posterURL}
          alt={movie.title}
          className="h-80 w-full object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-bold">{movie.title}</h3>
          <p className="text-sm text-gray-300 mt-2">{movie.description}</p>
          <p className="mt-3 text-yellow-400 font-semibold">⭐ {movie.rating}</p>
        </div>
      </div>
    </Link>
  );
}

export default MovieCard;
