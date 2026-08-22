import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface Artist {
  id: string;
  stage_name: string;
  primary_genre: string;
  country: string;
  city: string;
  bio?: string;
  profile_image_url?: string;
}

interface DiscoveryFeedProps {
  scoutId: string;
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

      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/discovery/feed?${params.toString()}`,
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

  const handleLike = async () => {
    if (currentIndex >= artists.length) return;
    const artist = artists[currentIndex];
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/shortlist/add`,
        {
          scout_id: scoutId,
          artist_id: artist.id,
          folder_name: 'Favorites',
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      handleNext();
    } catch (err) {
      console.error('Failed to add to shortlist', err);
    }
  };

  const handleNext = () => {
    if (currentIndex < artists.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePass = () => {
    handleNext();
  };

  if (loading) {
    return <div className="text-center py-8">Loading artists...</div>;
  }

  if (artists.length === 0) {
    return (
      <div className="card text-center py-12">
        <p className="text-gray-400 text-lg">No artists found</p>
        <p className="text-gray-500 text-sm mt-2">Try adjusting your filters</p>
      </div>
    );
  }

  const currentArtist = artists[currentIndex];
  const progress = ((currentIndex + 1) / artists.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <h2 className="text-3xl font-bold text-gold">DISCOVER ARTISTS</h2>

      {/* Filters */}
      <div className="card flex gap-4">
        <select
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
          className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
        >
          <option value="">All Genres</option>
          <option value="hip-hop">Hip Hop</option>
          <option value="rnb">R&B</option>
          <option value="afrobeats">Afrobeats</option>
          <option value="pop">Pop</option>
          <option value="jazz">Jazz</option>
          <option value="electronic">Electronic</option>
        </select>

        <select
          value={filters.country}
          onChange={(e) => setFilters({ ...filters, country: e.target.value })}
          className="px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
        >
          <option value="">All Countries</option>
          <option value="ZA">South Africa</option>
          <option value="NG">Nigeria</option>
          <option value="KE">Kenya</option>
          <option value="GH">Ghana</option>
          <option value="US">United States</option>
          <option value="UK">United Kingdom</option>
        </select>
      </div>

      {/* Progress */}
      <div className="w-full bg-gray-800 rounded-full h-2">
        <div
          className="bg-gold h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Artist Card */}
      <motion.div
        key={currentArtist.id}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="card aspect-video bg-gradient-to-br from-gold to-dark-gray flex flex-col justify-between p-8"
      >
        <div>
          <h2 className="text-5xl font-bold text-white mb-2">{currentArtist.stage_name}</h2>
          <p className="text-xl text-gray-300">{currentArtist.primary_genre}</p>
        </div>

        <div>
          <p className="text-lg text-gray-300 mb-4">
            📍 {currentArtist.city}, {currentArtist.country}
          </p>
          {currentArtist.bio && (
            <p className="text-sm text-gray-400 italic">"{currentArtist.bio}"</p>
          )}
        </div>
      </motion.div>

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={handlePass}
          className="w-16 h-16 rounded-full border-2 border-gray-400 text-gray-400 font-bold text-2xl hover:bg-gray-900 transition"
          title="Pass"
        >
          ✕
        </button>
        <button
          onClick={handleLike}
          className="w-16 h-16 rounded-full bg-gold text-black font-bold text-2xl hover:bg-yellow-500 transition"
          title="Like"
        >
          ♥
        </button>
      </div>

      {/* Counter */}
      <div className="text-center text-gray-400">
        {currentIndex + 1} of {artists.length}
      </div>
    </motion.div>
  );
}
