import Head from 'next/head';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function ScoutDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState<any>({
    artists_found: 0,
    shortlist_count: 0,
    matches: 0,
    contacted: 0,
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
      title: 'Discover Artists',
      description: 'Browse and find new talent',
      href: '/discover',
      icon: '🎵',
    },
    {
      title: 'My Shortlist',
      description: 'View your saved artists',
      href: '/shortlist',
      count: stats.shortlist_count,
      icon: '⭐',
    },
    {
      title: 'Post Opportunity',
      description: 'Share a new opportunity',
      href: '/opportunities/create',
      icon: '📢',
    },
    {
      title: 'Messages',
      description: 'Check your conversations',
      href: '/messages',
      icon: '💬',
    },
  ];

  return (
    <>
      <Head>
        <title>Scout Dashboard - Artist Scout</title>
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
              Welcome, {user?.name || 'Scout'}!
            </h1>
            <p className="text-gray-400">Find talent and manage your opportunities</p>
          </motion.div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-4 mb-12">
            <div className="card text-center">
              <p className="text-gray-400 mb-2">Artists Found</p>
              <p className="text-4xl font-bold text-gold">{stats.artists_found}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-400 mb-2">On Shortlist</p>
              <p className="text-4xl font-bold text-gold">{stats.shortlist_count}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-400 mb-2">Mutual Matches</p>
              <p className="text-4xl font-bold text-gold">{stats.matches}</p>
            </div>
            <div className="card text-center">
              <p className="text-gray-400 mb-2">Artists Contacted</p>
              <p className="text-4xl font-bold text-gold">{stats.contacted}</p>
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
                    <h3 className="text-lg font-bold text-gold mb-2 flex items-center gap-2">
                      <span>{action.icon}</span> {action.title}
                    </h3>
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
