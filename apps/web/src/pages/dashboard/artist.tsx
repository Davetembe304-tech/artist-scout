import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ArtistDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>({
    profile_views: 0,
    shortlist_count: 0,
    contact_requests: 0,
    messages_count: 0,
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (!userData) {
      router.push('/login');
      return;
    }
    setUser(JSON.parse(userData));
    // Fetch stats from API
  }, []);

  const quickActions = [
    {
      title: 'View Contact Requests',
      description: 'See who wants to work with you',
      href: '/artist/contact-requests',
      count: stats.contact_requests,
    },
    {
      title: 'Messages',
      description: 'Check your conversations',
      href: '/messages',
      count: stats.messages_count,
    },
    {
      title: 'Edit Profile',
      description: 'Update your information',
      href: '/profile/edit',
    },
    {
      title: 'Verification Status',
      description: 'Complete artist verification',
      href: '/verification',
    },
  ];

  return (
    <>
      <Head>
        <title>Artist Dashboard - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-6xl mx-auto">
          {/* Welcome */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-5xl font-bold text-gold mb-2">
              Welcome Back, {user?.name || 'Artist'}!
            </h1>
            <p className="text-gray-400">Manage your profile and connect with industry professionals</p>
          </motion.div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <div className="card text-center">
              <p className="text-gray-400 mb-2">Profile Views</p>
              <p className="text-4xl font-bold text-gold">{stats.profile_views}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-400 mb-2">On Shortlists</p>
              <p className="text-4xl font-bold text-gold">{stats.shortlist_count}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-400 mb-2">Contact Requests</p>
              <p className="text-4xl font-bold text-gold">{stats.contact_requests}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-400 mb-2">Messages</p>
              <p className="text-4xl font-bold text-gold">{stats.messages_count}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <h2 className="text-2xl font-bold text-gold mb-6">Quick Actions</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {quickActions.map((action, idx) => (
              <motion.a
                key={idx}
                href={action.href}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card hover:border-gold transition cursor-pointer block"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gold mb-2">{action.title}</h3>
                    <p className="text-gray-400 text-sm">{action.description}</p>
                  </div>
                  {action.count !== undefined && (
                    <span className="bg-gold text-black px-3 py-1 rounded-full font-bold text-sm">
                      {action.count}
                    </span>
                  )}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
