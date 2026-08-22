import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface Artist {
  id: string;
  stage_name: string;
  primary_genre: string;
  country: string;
  city: string;
  bio?: string;
  profile_image_url?: string;
  verification_status?: string;
}

interface DiscoveryFeedProps {
  scoutId?: string;
  userId?: string;
}

export default function DiscoveryFeed({ scoutId, userId }: DiscoveryFeedProps) {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    genre: '',
    country: '',
  });

  useEffect(() => {
    fetchArtists();
  }, [filters]);

  const fetchArtists = async () => {
    try {
      let url = `${process.env.NEXT_PUBLIC_API_URL}/api/discovery/feed`;
      const params = new URLSearchParams();

      if (filters.genre) params.append('genre', filters.genre);
      if (filters.country) params.append('country', filters.country);

      if (params.toString()) url += `?${params.toString()}`;

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setArtists(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch artists', err);
      setLoading(false);
    }
  };

  const handleShortlist = async (artistId: string) => {
    if (!scoutId) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/shortlist/add`,
        {
          scout_id: scoutId,
          artist_id: artistId,
          folder_name: 'Favorites',
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      alert('Added to shortlist!');
    } catch (err) {
      console.error('Failed to shortlist', err);
    }
  };

  const handlePass = () => {
    setCurrentIndex((prev) => (prev + 1) % artists.length);
  };

  if (loading) {
    return <div className="text-center py-8">Loading artists...</div>;
  }

  if (artists.length === 0) {
    return <div className="text-center py-8 text-gray-400">No artists found</div>;
  }

  const currentArtist = artists[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto"
    >
      {/* Filters */}
      <div className="flex gap-4 mb-8">
        <select
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
          className="px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold"
        >
          <option value="">All Genres</option>
          <option value="Hip-Hop">Hip-Hop</option>
          <option value="Pop">Pop</option>
          <option value="R&B">R&B</option>
          <option value="Jazz">Jazz</option>
          <option value="Rock">Rock</option>
        </select>

        <select
          value={filters.country}
          onChange={(e) => setFilters({ ...filters, country: e.target.value })}
          className="px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold"
        >
          <option value="">All Countries</option>
          <option value="South Africa">South Africa</option>
          <option value="Nigeria">Nigeria</option>
          <option value="Kenya">Kenya</option>
          <option value="USA">USA</option>
        </select>
      </div>

      {/* Card */}
      <motion.div
        key={currentArtist.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="card overflow-hidden"
      >
        {/* Image */}
        {currentArtist.profile_image_url && (
          <div className="relative w-full h-96 mb-6">
            <Image
              src={currentArtist.profile_image_url}
              alt={currentArtist.stage_name}
              fill
              className="object-cover"
            />
            {currentArtist.verification_status === 'verified' && (
              <div className="absolute top-4 right-4 bg-gold text-black px-3 py-1 rounded-full font-semibold text-sm">
                ✓ Verified
              </div>
            )}
          </div>
        )}

        {/* Info */}
        <h2 className="text-3xl font-bold text-gold mb-2">{currentArtist.stage_name}</h2>
        <p className="text-gold mb-4">{currentArtist.primary_genre}</p>
        <p className="text-gray-400 mb-6">
          {currentArtist.city}, {currentArtist.country}
        </p>

        {currentArtist.bio && (
          <p className="text-gray-300 mb-8 leading-relaxed">{currentArtist.bio}</p>
        )}

        {/* Actions */}
        {scoutId && (
          <div className="flex gap-4">
            <button onClick={handlePass} className="btn-secondary flex-1">
              Pass
            </button>
            <button
              onClick={() => handleShortlist(currentArtist.id)}
              className="btn-primary flex-1"
            >
              ♡ Shortlist
            </button>
          </div>
        )}
      </motion.div>

      {/* Progress */}
      <div className="mt-6 text-center text-gray-400 text-sm">
        {currentIndex + 1} of {artists.length}
      </div>
    </motion.div>
  );
}
