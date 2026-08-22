import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import { motion } from 'framer-motion';

interface ContactRequest {
  id: string;
  professional_name: string;
  company_name?: string;
  message?: string;
  status: string;
  created_at: string;
}

export default function ArtistContactRequests() {
  const router = useRouter();
  const [requests, setRequests] = useState<ContactRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [artistId, setArtistId] = useState<string | null>(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setArtistId(userData.id);
      fetchRequests(userData.id);
    }
  }, []);

  const fetchRequests = async (id: string) => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact/artist/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setRequests(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch requests', err);
      setLoading(false);
    }
  };

  const handleAccept = async (requestId: string) => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact/${requestId}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      if (artistId) fetchRequests(artistId);
    } catch (err) {
      console.error('Failed to accept request', err);
    }
  };

  const handleDecline = async (requestId: string) => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact/${requestId}/decline`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      if (artistId) fetchRequests(artistId);
    } catch (err) {
      console.error('Failed to decline request', err);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Contact Requests - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gold mb-8">CONTACT REQUESTS</h1>

          {requests.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-400 text-lg">No contact requests yet</p>
              <p className="text-gray-500 text-sm mt-2">Scouts will send requests when interested</p>
            </div>
          ) : (
            <div className="space-y-4">
              {requests.map((req) => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="card"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-gold">{req.professional_name}</h3>
                      {req.company_name && (
                        <p className="text-gray-400">{req.company_name}</p>
                      )}
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        req.status === 'accepted'
                          ? 'bg-green-900 text-green-300'
                          : req.status === 'declined'
                          ? 'bg-red-900 text-red-300'
                          : 'bg-yellow-900 text-yellow-300'
                      }`}
                    >
                      {req.status.toUpperCase()}
                    </span>
                  </div>

                  {req.message && (
                    <p className="text-gray-300 mb-4 italic">"{req.message}"</p>
                  )}

                  <p className="text-sm text-gray-500 mb-4">
                    {new Date(req.created_at).toLocaleDateString()}
                  </p>

                  {req.status === 'pending' && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleAccept(req.id)}
                        className="btn-primary flex-1"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleDecline(req.id)}
                        className="btn-secondary flex-1"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
