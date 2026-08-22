import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface Artist {
  id: string;
  stage_name: string;
  primary_genre: string;
  city: string;
  country: string;
  bio?: string;
  profile_image_url?: string;
  verified: boolean;
}

interface DiscoveryFeedProps {
  scoutId?: string;
}

export default function DiscoveryFeed({ scoutId }: DiscoveryFeedProps) {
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
      const params = new URLSearchParams();
      if (filters.genre) params.append('genre', filters.genre);
      if (filters.country) params.append('country', filters.country);
      if (scoutId) params.append('scout_id', scoutId);

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/discovery/feed?${params}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setArtists(response.data);
      setCurrentIndex(0);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch artists', err);
      setLoading(false);
    }
  };

  const handleLike = async (artistId: string) => {
    if (!scoutId) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/discovery/like`,
        {
          scout_id: scoutId,
          artist_id: artistId,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      handleNext();
    } catch (err) {
      console.error('Failed to like artist', err);
    }
  };

  const handlePass = () => {
    handleNext();
  };

  const handleNext = () => {
    if (currentIndex < artists.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      alert('No more artists to discover!');
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading discovery feed...</div>;
  }

  if (artists.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-400 text-lg">No artists match your filters</p>
        <button
          onClick={() => setFilters({ genre: '', country: '' })}
          className="btn-primary mt-4"
        >
          Clear Filters
        </button>
      </div>
    );
  }

  const currentArtist = artists[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Filters */}
      <div className="card">
        <h3 className="text-lg font-bold text-gold mb-4">Filters</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Genre"
            value={filters.genre}
            onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
            className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
          />
          <input
            type="text"
            placeholder="Country"
            value={filters.country}
            onChange={(e) => setFilters({ ...filters, country: e.target.value })}
            className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Artist Card */}
      <motion.div
        key={currentArtist.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card overflow-hidden"
      >
        {currentArtist.profile_image_url && (
          <img
            src={currentArtist.profile_image_url}
            alt={currentArtist.stage_name}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />
        )}

        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-3xl font-bold text-gold">{currentArtist.stage_name}</h2>
          {currentArtist.verified && (
            <span className="text-blue-400" title="Verified">✓</span>
          )}
        </div>

        <p className="text-sm text-gray-400 mb-3">
          {currentArtist.primary_genre} • {currentArtist.city}, {currentArtist.country}
        </p>

        {currentArtist.bio && (
          <p className="text-gray-300 mb-6">{currentArtist.bio}</p>
        )}

        <div className="flex gap-4">
          <button
            onClick={handlePass}
            className="btn-secondary flex-1"
          >
            Pass
          </button>
          <button
            onClick={() => handleLike(currentArtist.id)}
            className="btn-primary flex-1"
          >
            Like ♥
          </button>
        </div>
      </motion.div>

      {/* Progress */}
      <div className="text-center text-gray-400 text-sm">
        {currentIndex + 1} of {artists.length}
      </div>
    </motion.div>
  );
}
