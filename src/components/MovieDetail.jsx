import { useParams, Link } from "react-router-dom";

function MovieDetail({ movies }) {
  const { title } = useParams();
  const movie = movies.find((m) => m.title === title);

  if (!movie)
    return (
      <div className="text-white text-center mt-10">
        Film non trouvé
        <br />
        <Link to="/" className="text-blue-400 underline mt-4 block">
          Retour à l'accueil
        </Link>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-4">{movie.title}</h1>
      <p className="mb-6 text-center max-w-2xl">{movie.descriptionLongue}</p>

      <div className="mb-6 w-full max-w-3xl">
        <iframe
          width="100%"
          height="500"
          src={movie.trailerURL}
          title={`${movie.title} Trailer`}
          frameBorder="0"
          allowFullScreen
          className="rounded-lg"
        ></iframe>
      </div>

      <Link
        to="/"
        className="bg-blue-600 px-6 py-2 rounded hover:bg-blue-700 transition"
      >
        Retour à l'accueil
      </Link>
    </div>
  );
}

export default MovieDetail;
