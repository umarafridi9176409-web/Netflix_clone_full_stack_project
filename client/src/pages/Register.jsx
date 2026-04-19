import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', avatar: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await register(form);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-md flex-col justify-center px-4 py-12 sm:px-6">
      <div className="rounded-3xl border border-white/10 bg-surface p-8 shadow-glow">
        <h1 className="text-3xl font-semibold">Create account</h1>
        <p className="mt-2 text-slate-400">Register and start streaming your favorite movies.</p>
        {error && <div className="mt-4 rounded-lg bg-red-500/20 px-4 py-3 text-sm text-red-300">{error}</div>}
        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <input
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            type="email"
            placeholder="Email"
            className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            type="password"
            placeholder="Password"
            className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <input
            value={form.avatar}
            onChange={(e) => setForm({ ...form, avatar: e.target.value })}
            type="text"
            placeholder="Avatar URL (optional)"
            className="w-full rounded-3xl border border-white/10 bg-black/70 px-4 py-3 text-white outline-none focus:border-accent"
          />
          <button className="w-full rounded-3xl bg-accent px-4 py-3 font-semibold text-black transition hover:bg-red-600">
            Register
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-white hover:text-accent">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
