import { useEffect, useState } from 'react';
import API from '../services/api';

export default function AdminDashboard() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', thumbnail: '', banner: '', videoUrl: '', categoryId: '', rating: 7.5, year: 2024 });
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await API.post('/movies', form);
      setMessage('Movie added successfully.');
      setSubmitted(true);
    } catch (err) {
      setMessage(err.response?.data?.message || 'Unable to add movie');
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl bg-surface p-8 shadow-glow">
        <h1 className="text-3xl font-semibold">Admin Dashboard</h1>
        <p className="mt-2 text-slate-400">Add new movies and manage collections.</p>
        {message && <div className="mt-4 rounded-3xl bg-white/10 p-4 text-sm text-slate-300">{message}</div>}
        <form onSubmit={handleSubmit} className="mt-8 grid gap-4 md:grid-cols-2">
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Title"
            className="rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.categoryId}
            onChange={(e) => setForm({ ...form, categoryId: e.target.value })}
            placeholder="Category ID"
            className="rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.year}
            onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
            type="number"
            placeholder="Year"
            className="rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
            type="number"
            step="0.1"
            placeholder="Rating"
            className="rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.thumbnail}
            onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
            placeholder="Thumbnail URL"
            className="col-span-2 rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.banner}
            onChange={(e) => setForm({ ...form, banner: e.target.value })}
            placeholder="Banner URL"
            className="col-span-2 rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.videoUrl}
            onChange={(e) => setForm({ ...form, videoUrl: e.target.value })}
            placeholder="Video URL"
            className="col-span-2 rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Description"
            rows="4"
            className="col-span-2 rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <button className="col-span-2 rounded-3xl bg-accent px-6 py-3 font-semibold text-black transition hover:bg-red-600">
            Add movie
          </button>
        </form>
      </div>
    </main>
  );
}
