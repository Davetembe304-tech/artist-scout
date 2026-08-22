import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface VerificationDocument {
  type: 'id' | 'proof_of_work' | 'social_media';
  url?: string;
  status?: 'pending' | 'approved' | 'rejected';
}

interface VerificationProps {
  artistId: string;
}

export default function ArtistVerification({ artistId }: VerificationProps) {
  const [documents, setDocuments] = useState<VerificationDocument[]>([
    { type: 'id', status: 'pending' },
    { type: 'proof_of_work', status: 'pending' },
    { type: 'social_media', status: 'pending' },
  ]);
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (type: 'id' | 'proof_of_work' | 'social_media', file: File) => {
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);

      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/verification/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setDocuments(
        documents.map((doc) =>
          doc.type === type ? { ...doc, url: response.data.url } : doc
        )
      );
    } catch (err) {
      console.error('Upload failed', err);
      alert('Failed to upload document');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (documents.some((d) => !d.url)) {
      alert('Please upload all required documents');
      return;
    }

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/verification/submit`,
        {
          artist_id: artistId,
          documents: documents.map((d) => ({ type: d.type, url: d.url })),
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      alert('Verification submitted successfully!');
    } catch (err) {
      console.error('Submission failed', err);
      alert('Failed to submit verification');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto card"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">ARTIST VERIFICATION</h2>

      <div className="space-y-6">
        {documents.map((doc) => (
          <div key={doc.type} className="border border-gray-700 rounded-lg p-4">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-bold text-gold capitalize">
                  {doc.type === 'id' && 'Government ID'}
                  {doc.type === 'proof_of_work' && 'Proof of Work'}
                  {doc.type === 'social_media' && 'Social Media Verification'}
                </h3>
                <p className="text-sm text-gray-400 mt-1">
                  {doc.type === 'id' && 'Upload a clear photo of your ID'}
                  {doc.type === 'proof_of_work' && 'Upload recent music or performance'}
                  {doc.type === 'social_media' && 'Link your verified social media'}
                </p>
              </div>
              {doc.status && (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold ${
                    doc.status === 'approved'
                      ? 'bg-green-900 text-green-300'
                      : doc.status === 'rejected'
                      ? 'bg-red-900 text-red-300'
                      : 'bg-yellow-900 text-yellow-300'
                  }`}
                >
                  {doc.status.toUpperCase()}
                </span>
              )}
            </div>

            {doc.url ? (
              <div className="bg-green-900 bg-opacity-20 border border-green-700 rounded p-3 text-green-300 text-sm">
                ✓ Uploaded successfully
              </div>
            ) : (
              <label className="block">
                <input
                  type="file"
                  onChange={(e) => {
                    if (e.target.files?.[0]) {
                      handleFileUpload(doc.type as any, e.target.files[0]);
                    }
                  }}
                  className="hidden"
                  accept="image/*,video/*,.pdf"
                  disabled={uploading}
                />
                <div className="border-2 border-dashed border-gold rounded p-8 text-center cursor-pointer hover:bg-gold hover:bg-opacity-10 transition">
                  <p className="text-gold font-semibold">
                    {uploading ? 'Uploading...' : '📁 Click to upload'}
                  </p>
                </div>
              </label>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={documents.some((d) => !d.url)}
        className="btn-primary w-full mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Submit for Verification
      </button>
    </motion.div>
  );
}
