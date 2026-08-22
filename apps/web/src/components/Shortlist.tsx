import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface ArtistProfile {
  id: string;
  stage_name: string;
  primary_genre: string;
  country: string;
  city: string;
}

interface ShortlistProps {
  scoutId: string;
}

export default function Shortlist({ scoutId }: ShortlistProps) {
  const [shortlist, setShortlist] = useState<ArtistProfile[]>([]);
  const [folders, setFolders] = useState<string[]>([]);
  const [selectedFolder, setSelectedFolder] = useState<string>('Favorites');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShortlist();
  }, [scoutId, selectedFolder]);

  const fetchShortlist = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/shortlist/${scoutId}?folder_name=${selectedFolder}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setShortlist(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch shortlist', err);
      setLoading(false);
    }
  };

  const handleRemove = async (artistId: string) => {
    try {
      await axios.delete(
        `${process.env.NEXT_PUBLIC_API_URL}/api/shortlist/${scoutId}/${artistId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      fetchShortlist();
    } catch (err) {
      console.error('Failed to remove from shortlist', err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading shortlist...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">My Shortlist</h2>

      <div className="flex gap-2 mb-4 flex-wrap">
        {['Favorites', 'Vocalists', 'Rappers', 'Producers'].map((folder) => (
          <button
            key={folder}
            onClick={() => setSelectedFolder(folder)}
            className={`px-4 py-2 rounded-lg font-semibold transition ${
              selectedFolder === folder
                ? 'bg-gold text-black'
                : 'bg-dark-gray text-gold border border-gold'
            }`}
          >
            {folder}
          </button>
        ))}
      </div>

      {shortlist.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No artists in this folder</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {shortlist.map((artist) => (
            <motion.div
              key={artist.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card"
            >
              <h3 className="text-lg font-bold text-gold mb-2">{artist.stage_name}</h3>
              <p className="text-sm text-gray-400 mb-1">{artist.primary_genre}</p>
              <p className="text-sm text-gray-400 mb-4">
                {artist.city}, {artist.country}
              </p>
              <button
                onClick={() => handleRemove(artist.id)}
                className="btn-secondary w-full text-sm"
              >
                Remove
              </button>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
