import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function ArtistProfileSetup() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    stage_name: '',
    primary_genre: '',
    bio: '',
    country: '',
    city: '',
    social_links: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const user = localStorage.getItem('user');
      const userData = user ? JSON.parse(user) : {};

      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/artist/profile`,
        {
          user_id: userData.id,
          ...formData,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );

      router.push('/artist/dashboard');
    } catch (err) {
      console.error('Profile setup failed', err);
      alert('Failed to setup profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Profile Setup - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h1 className="text-4xl font-bold text-gold mb-2">SET UP YOUR PROFILE</h1>
            <p className="text-gray-400 mb-8">Help scouts discover your talent</p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Stage Name *
                </label>
                <input
                  type="text"
                  name="stage_name"
                  value={formData.stage_name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                  placeholder="Your stage name"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Primary Genre *
                </label>
                <select
                  name="primary_genre"
                  value={formData.primary_genre}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                >
                  <option value="">Select a genre</option>
                  <option value="Hip-Hop">Hip-Hop</option>
                  <option value="Amapiano">Amapiano</option>
                  <option value="Gqom">Gqom</option>
                  <option value="Afrobeats">Afrobeats</option>
                  <option value="House">House</option>
                  <option value="Kwaito">Kwaito</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                  placeholder="Tell scouts about yourself..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gold mb-2">
                    Country *
                  </label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                    placeholder="e.g., South Africa"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gold mb-2">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                    placeholder="e.g., Johannesburg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Social Media Links
                </label>
                <input
                  type="text"
                  name="social_links"
                  value={formData.social_links}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                  placeholder="Comma-separated URLs"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Setting up...' : 'Complete Setup'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}
