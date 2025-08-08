
import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [query, setQuery] = useState('');

  const searchMovie = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query) return;
    window.location.href = `/search?q=${query}`;
  };

  return (
    <nav className="flex items-center justify-between p-4 bg-black">
      <Link href="/">
        <img src="/logo.png" alt="VegaFlix" className="h-10" />
      </Link>
      <form onSubmit={searchMovie}>
        <input
          type="text"
          placeholder="Search movies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="p-2 rounded text-black"
        />
      </form>
    </nav>
  );
}
