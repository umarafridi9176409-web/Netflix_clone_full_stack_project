import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-96px)] items-center justify-center px-4 py-20 text-center text-white">
      <div>
        <h1 className="text-5xl font-bold">404</h1>
        <p className="mt-4 text-lg text-slate-300">Page not found. Back to home?</p>
        <Link to="/" className="mt-8 inline-flex rounded-full bg-accent px-6 py-3 font-semibold text-black">
          Home
        </Link>
      </div>
    </div>
  );
}
