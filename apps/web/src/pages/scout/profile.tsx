import { useState, useEffect } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface ScoutProfileData {
  id: string;
  user_id: string;
  professional_name: string;
  company_name?: string;
  bio?: string;
  country: string;
  city: string;
  profile_image_url?: string;
  verification_status: string;
  years_experience?: number;
  specializations?: string[];
}

export default function ScoutProfile() {
  const [profile, setProfile] = useState<ScoutProfileData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<ScoutProfileData>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const user = localStorage.getItem('user');
      if (!user) return;

      const userData = JSON.parse(user);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/scouts/${userData.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setProfile(response.data);
      setFormData(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch profile', err);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      const response = await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/scouts/${profile?.id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setProfile(response.data);
      setIsEditing(false);
    } catch (err) {
      console.error('Failed to update profile', err);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  if (!profile) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Profile not found</div>;
  }

  return (
    <>
      <Head>
        <title>{profile.professional_name} - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-2xl mx-auto">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="card">
            {/* Header */}
            <div className="flex justify-between items-start mb-8">
              <div>
                <h1 className="text-4xl font-bold text-gold mb-2">{profile.professional_name}</h1>
                {profile.company_name && (
                  <p className="text-gold text-lg">{profile.company_name}</p>
                )}
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="btn-primary"
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {/* Profile Image */}
            {profile.profile_image_url && (
              <div className="relative w-full h-64 mb-8 rounded-lg overflow-hidden">
                <Image
                  src={profile.profile_image_url}
                  alt={profile.professional_name}
                  fill
                  className="object-cover"
                />
              </div>
            )}

            {/* Info */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gold mb-2">Location</label>
                {isEditing ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={formData.city || ''}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      placeholder="City"
                      className="flex-1 px-3 py-2 bg-black border border-gray-700 rounded text-white"
                    />
                    <input
                      type="text"
                      value={formData.country || ''}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      placeholder="Country"
                      className="flex-1 px-3 py-2 bg-black border border-gray-700 rounded text-white"
                    />
                  </div>
                ) : (
                  <p className="text-gray-300">
                    {profile.city}, {profile.country}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gold mb-2">Bio</label>
                {isEditing ? (
                  <textarea
                    value={formData.bio || ''}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    className="w-full px-3 py-2 bg-black border border-gray-700 rounded text-white h-24"
                  />
                ) : (
                  <p className="text-gray-300">{profile.bio}</p>
                )}
              </div>

              {profile.years_experience && (
                <div>
                  <label className="block text-sm font-semibold text-gold mb-2">Years of Experience</label>
                  <p className="text-gray-300">{profile.years_experience}</p>
                </div>
              )}

              {profile.verification_status && (
                <div>
                  <label className="block text-sm font-semibold text-gold mb-2">Verification Status</label>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      profile.verification_status === 'verified'
                        ? 'bg-green-900 text-green-300'
                        : profile.verification_status === 'pending'
                        ? 'bg-yellow-900 text-yellow-300'
                        : 'bg-red-900 text-red-300'
                    }`}
                  >
                    {profile.verification_status.toUpperCase()}
                  </span>
                </div>
              )}
            </div>

            {isEditing && (
              <button onClick={handleSave} className="btn-primary w-full mt-8">
                Save Changes
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
}
