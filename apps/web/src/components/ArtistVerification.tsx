import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface ArtistProfile {
  id: string;
  stage_name: string;
  primary_genre: string;
  country: string;
  city: string;
  bio?: string;
  profile_image_url?: string;
  verified: boolean;
}

interface VerificationProps {
  artistId?: string;
}

export default function ArtistVerification({ artistId }: VerificationProps) {
  const [artist, setArtist] = useState<ArtistProfile | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<string>('pending');
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (artistId) {
      fetchArtistData();
    }
  }, [artistId]);

  const fetchArtistData = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/artists/${artistId}/verification`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setArtist(response.data.artist);
      setVerificationStatus(response.data.status);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch artist data', err);
      setLoading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || !artistId) return;

    setUploading(true);
    const formData = new FormData();
    Array.from(files).forEach((file) => {
      formData.append('documents', file);
    });

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/artists/${artistId}/verify-documents`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );
      setVerificationStatus('submitted');
      alert('Documents submitted for verification!');
    } catch (err) {
      console.error('Upload failed', err);
      alert('Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading verification status...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card max-w-2xl"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">Artist Verification</h2>

      {artist && (
        <div className="mb-6">
          <p className="text-lg font-semibold text-white mb-2">{artist.stage_name}</p>
          <p className="text-gray-400">{artist.primary_genre}</p>
        </div>
      )}

      {/* Status Badge */}
      <div className="mb-6">
        <p className="text-gray-400 mb-2">Verification Status:</p>
        <div
          className={`inline-block px-4 py-2 rounded-lg font-bold text-lg ${
            verificationStatus === 'verified'
              ? 'bg-green-900 text-green-300'
              : verificationStatus === 'submitted'
              ? 'bg-blue-900 text-blue-300'
              : 'bg-gray-700 text-gray-300'
          }`}
        >
          {verificationStatus.toUpperCase()}
        </div>
      </div>

      {/* Verification Steps */}
      <div className="mb-6">
        <h3 className="text-lg font-bold text-gold mb-4">Verification Requirements:</h3>
        <ul className="space-y-3">
          <li className="flex items-center gap-3 text-gray-300">
            <span className={verificationStatus !== 'pending' ? 'text-green-400' : 'text-gray-500'}>✓</span>
            Valid government-issued ID
          </li>
          <li className="flex items-center gap-3 text-gray-300">
            <span className={verificationStatus === 'verified' ? 'text-green-400' : 'text-gray-500'}>✓</span>
            Proof of music work (recordings, music credits)
          </li>
          <li className="flex items-center gap-3 text-gray-300">
            <span className={verificationStatus === 'verified' ? 'text-green-400' : 'text-gray-500'}>✓</span>
            Professional photos or branding materials
          </li>
        </ul>
      </div>

      {/* Upload Section */}
      {verificationStatus !== 'verified' && (
        <div className="border-2 border-dashed border-gold rounded-lg p-6 text-center">
          <label className="cursor-pointer">
            <input
              type="file"
              multiple
              onChange={handleFileUpload}
              disabled={uploading}
              className="hidden"
              accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            />
            <div className="text-gold font-semibold mb-2">
              {uploading ? 'Uploading...' : 'Click to upload documents'}
            </div>
            <p className="text-gray-400 text-sm">PDF, images, or documents (max 10MB each)</p>
          </label>
        </div>
      )}

      {verificationStatus === 'verified' && (
        <div className="bg-green-900 bg-opacity-20 border border-green-700 rounded-lg p-4 text-green-300 text-center">
          ✓ Your profile is verified! You can now connect with scouts.
        </div>
      )}
    </motion.div>
  );
}
