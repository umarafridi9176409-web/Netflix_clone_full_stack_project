import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import movieService from '../services/movieService';

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadMovie = async () => {
      try {
        const data = await movieService.fetchMovie(id);
        setMovie(data);
      } finally {
        setLoading(false);
      }
    };
    loadMovie();
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-slate-300">Loading movie details...</div>;
  }

  if (!movie) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-slate-300">Movie not found.</div>;
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_0.5fr]">
        <div className="rounded-3xl bg-surface p-6 shadow-glow">
          <img src={movie.banner} alt={movie.title} className="w-full rounded-3xl object-cover" />
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-slate-400">
              <span>{movie.year}</span>
              <span>{movie.rating}/10</span>
              <span>{movie.category?.name}</span>
            </div>
            <h1 className="text-4xl font-bold">{movie.title}</h1>
            <p className="text-slate-300">{movie.description}</p>
            <Link
              to={`/watch/${movie.id}`}
              className="inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-black transition hover:bg-red-600"
            >
              Resume Watch
            </Link>
          </div>
        </div>
        <aside className="rounded-3xl bg-surface p-6 shadow-glow">
          <h2 className="text-2xl font-semibold">Movie Info</h2>
          <div className="mt-4 space-y-3 text-slate-300">
            <div>
              <span className="font-semibold text-white">Category: </span> {movie.category?.name}
            </div>
            <div>
              <span className="font-semibold text-white">Rating: </span> {movie.rating}/10
            </div>
            <div>
              <span className="font-semibold text-white">Year: </span> {movie.year}
            </div>
            <div>
              <span className="font-semibold text-white">Popularity: </span> {movie.popularity}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
