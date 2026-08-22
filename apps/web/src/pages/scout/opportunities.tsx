import { useState } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { motion } from 'framer-motion';

export default function PostOpportunity() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'collaboration',
    location: '',
    deadline: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/opportunities`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setSuccess(true);
      setFormData({
        title: '',
        description: '',
        type: 'collaboration',
        location: '',
        deadline: '',
      });
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to post opportunity', err);
      alert('Failed to post opportunity');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Post Opportunity - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="card"
          >
            <h1 className="text-4xl font-bold text-gold mb-8">POST AN OPPORTUNITY</h1>

            {success && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-green-900 bg-opacity-20 border border-green-700 rounded p-4 mb-6 text-green-300"
              >
                ✓ Opportunity posted successfully!
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Opportunity Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                  placeholder="e.g., Featured Artist for Music Festival"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                  placeholder="Describe the opportunity in detail..."
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gold mb-2">
                    Opportunity Type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                  >
                    <option value="collaboration">Collaboration</option>
                    <option value="performance">Performance</option>
                    <option value="recording">Recording</option>
                    <option value="production">Production</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gold mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                    placeholder="e.g., Johannesburg, South Africa"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gold mb-2">
                  Application Deadline
                </label>
                <input
                  type="date"
                  name="deadline"
                  value={formData.deadline}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-dark-gray border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Posting...' : 'Post Opportunity'}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </>
  );
}
