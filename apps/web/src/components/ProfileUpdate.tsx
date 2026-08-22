import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface ProfileUpdateProps {
  userId: string;
  accountType: 'artist' | 'scout';
}

export default function ProfileUpdate({ userId, accountType }: ProfileUpdateProps) {
  const [formData, setFormData] = useState<Record<string, any>>({
    stage_name: '',
    primary_genre: '',
    bio: '',
    city: '',
    country: '',
    social_links: {},
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfileData();
  }, [userId]);

  const fetchProfileData = async () => {
    try {
      const endpoint = accountType === 'artist' ? 'artists' : 'scouts';
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/${endpoint}/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setFormData(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch profile', err);
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSocialLinkChange = (platform: string, value: string) => {
    setFormData({
      ...formData,
      social_links: {
        ...formData.social_links,
        [platform]: value,
      },
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const endpoint = accountType === 'artist' ? 'artists' : 'scouts';
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/${endpoint}/${userId}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      alert('Profile updated successfully!');
      setSaving(false);
    } catch (err) {
      console.error('Failed to update profile', err);
      alert('Failed to update profile. Please try again.');
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading profile...</div>;
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card max-w-2xl"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">Update Profile</h2>

      <div className="space-y-4 mb-6">
        {accountType === 'artist' && (
          <>
            <div>
              <label className="block text-gold font-semibold mb-2">Stage Name</label>
              <input
                type="text"
                name="stage_name"
                value={formData.stage_name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-gold font-semibold mb-2">Primary Genre</label>
              <input
                type="text"
                name="primary_genre"
                value={formData.primary_genre}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
              />
            </div>
          </>
        )}

        <div>
          <label className="block text-gold font-semibold mb-2">Bio</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            rows={4}
            className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
            placeholder="Tell us about yourself..."
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gold font-semibold mb-2">City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gold font-semibold mb-2">Country</label>
            <input
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-gold font-semibold mb-2">Social Links</label>
          <div className="space-y-2">
            {['instagram', 'twitter', 'youtube', 'spotify'].map((platform) => (
              <input
                key={platform}
                type="url"
                placeholder={`${platform.charAt(0).toUpperCase() + platform.slice(1)} URL`}
                value={formData.social_links?.[platform] || ''}
                onChange={(e) => handleSocialLinkChange(platform, e.target.value)}
                className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none text-sm"
              />
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="btn-primary w-full"
      >
        {saving ? 'Saving...' : 'Save Changes'}
      </button>
    </motion.form>
  );
}
