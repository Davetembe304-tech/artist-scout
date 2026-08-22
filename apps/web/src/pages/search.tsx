import { useState, useEffect } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import { motion } from 'framer-motion';

interface SearchFilters {
  query: string;
  genre: string;
  country: string;
  verification: string;
}

export default function ArtistSearchPage() {
  const router = useRouter();
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    genre: '',
    country: '',
    verification: '',
  });

  useEffect(() => {
    if (router.query.q) {
      setFilters({ ...filters, query: router.query.q as string });
      performSearch();
    }
  }, [router.query]);

  const performSearch = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.query) params.append('q', filters.query);
      if (filters.genre) params.append('genre', filters.genre);
      if (filters.country) params.append('country', filters.country);
      if (filters.verification) params.append('verification', filters.verification);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/search/artists?${params.toString()}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setResults(response.data);
    } catch (err) {
      console.error('Search failed', err);
    }
    setLoading(false);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  return (
    <>
      <Head>
        <title>Search Artists - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gold mb-8">SEARCH ARTISTS</h1>

          {/* Search Form */}
          <form onSubmit={handleSearch} className="card mb-8">
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Search by name, genre, or location..."
                value={filters.query}
                onChange={(e) => setFilters({ ...filters, query: e.target.value })}
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
              />

              <div className="grid grid-cols-3 gap-4">
                <select
                  value={filters.genre}
                  onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
                  className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white"
                >
                  <option value="">All Genres</option>
                  <option value="Hip-Hop">Hip-Hop</option>
                  <option value="Pop">Pop</option>
                  <option value="R&B">R&B</option>
                </select>

                <select
                  value={filters.country}
                  onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                  className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white"
                >
                  <option value="">All Countries</option>
                  <option value="South Africa">South Africa</option>
                  <option value="Nigeria">Nigeria</option>
                </select>

                <select
                  value={filters.verification}
                  onChange={(e) => setFilters({ ...filters, verification: e.target.value })}
                  className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white"
                >
                  <option value="">All Artists</option>
                  <option value="verified">Verified Only</option>
                </select>
              </div>

              <button type="submit" className="btn-primary w-full">
                Search
              </button>
            </div>
          </form>

          {/* Results */}
          {loading ? (
            <div className="text-center text-gray-400">Searching...</div>
          ) : results.length === 0 ? (
            <div className="text-center text-gray-400">No results found</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {results.map((artist) => (
                <motion.div
                  key={artist.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card cursor-pointer hover:border-gold transition"
                  onClick={() => router.push(`/artist/${artist.id}`)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-xl font-bold text-gold">{artist.stage_name}</h3>
                      <p className="text-sm text-gray-400">{artist.primary_genre}</p>
                    </div>
                    {artist.verification_status === 'verified' && (
                      <span className="text-gold text-xl">✓</span>
                    )}
                  </div>
                  <p className="text-gray-300 text-sm mb-3">
                    {artist.city}, {artist.country}
                  </p>
                  <p className="text-gray-400 text-sm line-clamp-2">{artist.bio}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
