import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import movieService from '../services/movieService';

export default function Watch() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const data = await movieService.fetchMovie(id);
        setMovie(data);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-slate-300">Loading player...</div>;
  }

  if (!movie) {
    return <div className="mx-auto max-w-6xl px-4 py-16 text-slate-300">Movie not found.</div>;
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl bg-surface p-6 shadow-glow">
        <h1 className="mb-4 text-3xl font-bold">Now Playing: {movie.title}</h1>
        <div className="aspect-video overflow-hidden rounded-3xl border border-white/10 bg-black">
          <video controls className="h-full w-full bg-black">
            <source src={movie.videoUrl} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
        <div className="mt-6 space-y-3 text-slate-300">
          <p>{movie.description}</p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <span>{movie.year}</span>
            <span>{movie.rating}/10</span>
            <span>{movie.category?.name}</span>
          </div>
        </div>
      </div>
    </main>
  );
}
