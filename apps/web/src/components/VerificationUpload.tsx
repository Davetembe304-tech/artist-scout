import { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface VerificationProps {
  userId: string;
  accountType: 'artist' | 'scout';
  onVerified: () => void;
}

export default function VerificationUpload({ userId, accountType, onVerified }: VerificationProps) {
  const [step, setStep] = useState(1);
  const [documents, setDocuments] = useState<{ [key: string]: File | null }>({
    id_document: null,
    proof_of_address: null,
    music_sample: accountType === 'artist' ? null : undefined,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, docType: string) => {
    const file = e.target.files?.[0];
    if (file) {
      setDocuments({ ...documents, [docType]: file });
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append('user_id', userId);

    Object.entries(documents).forEach(([key, file]) => {
      if (file) {
        formData.append(key, file);
      }
    });

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/verification/submit`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setMessage('Verification submitted successfully! You will hear back within 48 hours.');
      setTimeout(() => onVerified(), 2000);
    } catch (err) {
      console.error('Verification failed', err);
      setMessage('Failed to submit verification. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card max-w-2xl mx-auto"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">IDENTITY VERIFICATION</h2>

      {/* Steps */}
      <div className="flex justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`flex-1 h-2 mx-2 rounded-full ${
              s <= step ? 'bg-gold' : 'bg-gray-700'
            }`}
          ></div>
        ))}
      </div>

      {/* Step Content */}
      <div className="space-y-4 mb-6">
        {step === 1 && (
          <div>
            <label className="block text-gold font-semibold mb-2">ID Document (Passport/Driver's License)</label>
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => handleFileChange(e, 'id_document')}
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white"
            />
            {documents.id_document && (
              <p className="text-sm text-green-500 mt-2">✓ {documents.id_document.name}</p>
            )}
          </div>
        )}

        {step === 2 && (
          <div>
            <label className="block text-gold font-semibold mb-2">Proof of Address</label>
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={(e) => handleFileChange(e, 'proof_of_address')}
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white"
            />
            {documents.proof_of_address && (
              <p className="text-sm text-green-500 mt-2">✓ {documents.proof_of_address.name}</p>
            )}
          </div>
        )}

        {step === 3 && accountType === 'artist' && (
          <div>
            <label className="block text-gold font-semibold mb-2">Music Sample (MP3/WAV)</label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => handleFileChange(e, 'music_sample')}
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white"
            />
            {documents.music_sample && (
              <p className="text-sm text-green-500 mt-2">✓ {documents.music_sample.name}</p>
            )}
          </div>
        )}
      </div>

      {message && (
        <p className={`text-sm mb-4 p-3 rounded ${
          message.includes('successfully')
            ? 'bg-green-900 text-green-300'
            : 'bg-red-900 text-red-300'
        }`}>
          {message}
        </p>
      )}

      {/* Navigation Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => setStep(Math.max(1, step - 1))}
          disabled={step === 1}
          className="btn-secondary flex-1 disabled:opacity-50"
        >
          Back
        </button>

        {step < 3 ? (
          <button
            onClick={() => setStep(step + 1)}
            disabled={!Object.values(documents)[step - 1]}
            className="btn-primary flex-1 disabled:opacity-50"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={loading || !documents.id_document || !documents.proof_of_address}
            className="btn-primary flex-1 disabled:opacity-50"
          >
            {loading ? 'Submitting...' : 'Submit Verification'}
          </button>
        )}
      </div>
    </motion.div>
  );
}
