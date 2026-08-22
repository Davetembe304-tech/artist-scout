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

  const handleNext = () => {
    if (currentIndex < artists.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleShortlist = async (artist: Artist, folder: string = 'Favorites') => {
    if (!scoutId) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/shortlist`,
        {
          scout_id: scoutId,
          artist_id: artist.id,
          folder_name: folder,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      alert(`${artist.stage_name} added to ${folder}!`);
    } catch (err) {
      console.error('Failed to shortlist artist', err);
    }
  };

  const handleContact = async (artist: Artist) => {
    if (!scoutId) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact/request`,
        {
          scout_id: scoutId,
          artist_id: artist.id,
          message: '',
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      alert('Contact request sent!');
    } catch (err) {
      console.error('Failed to send contact request', err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading discovery feed...</div>;
  }

  if (artists.length === 0) {
    return <div className="text-center py-8 text-gray-400">No artists found matching your filters</div>;
  }

  const currentArtist = artists[currentIndex];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto"
    >
      {/* Filters */}
      <div className="mb-6 flex gap-4">
        <input
          type="text"
          placeholder="Filter by genre..."
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
          className="flex-1 px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
        />
        <input
          type="text"
          placeholder="Filter by country..."
          value={filters.country}
          onChange={(e) => setFilters({ ...filters, country: e.target.value })}
          className="flex-1 px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
        />
      </div>

      {/* Artist Card */}
      <motion.div
        key={currentArtist.id}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="card overflow-hidden"
      >
        {currentArtist.profile_image_url && (
          <div className="relative w-full h-64 mb-4 bg-gray-800">
            <Image
              src={currentArtist.profile_image_url}
              alt={currentArtist.stage_name}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-gold">{currentArtist.stage_name}</h2>
            {currentArtist.verified && (
              <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-bold">✓ VERIFIED</span>
            )}
          </div>

          <div className="text-gray-400 space-y-1">
            <p className="text-lg">{currentArtist.primary_genre}</p>
            <p>{currentArtist.city}, {currentArtist.country}</p>
          </div>

          {currentArtist.bio && (
            <p className="text-gray-300 italic">"{currentArtist.bio}"</p>
          )}

          {/* Navigation */}
          <div className="flex justify-between items-center pt-4 border-t border-gray-700">
            <button
              onClick={handlePrevious}
              disabled={currentIndex === 0}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ← Previous
            </button>

            <span className="text-gray-400">
              {currentIndex + 1} / {artists.length}
            </span>

            <button
              onClick={handleNext}
              disabled={currentIndex === artists.length - 1}
              className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next →
            </button>
          </div>

          {/* Actions */}
          {scoutId && (
            <div className="grid grid-cols-2 gap-2 pt-4">
              <button
                onClick={() => handleShortlist(currentArtist)}
                className="btn-primary text-sm"
              >
                ♥ Shortlist
              </button>
              <button
                onClick={() => handleContact(currentArtist)}
                className="btn-secondary text-sm"
              >
                📧 Contact
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
