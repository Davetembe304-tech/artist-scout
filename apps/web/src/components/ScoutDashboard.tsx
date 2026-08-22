import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface ScoutStats {
  shortlist_count: number;
  contact_requests_sent: number;
  opportunities_posted: number;
  unread_messages: number;
}

interface ScoutDashboardProps {
  scoutId: string;
}

export default function ScoutDashboard({ scoutId }: ScoutDashboardProps) {
  const [stats, setStats] = useState<ScoutStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, [scoutId]);

  const fetchStats = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/scout/stats/${scoutId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setStats(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch stats', err);
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return <div className="text-center py-8">Loading dashboard...</div>;
  }

  const statCards = [
    { label: 'Shortlist', value: stats.shortlist_count, icon: '♥' },
    { label: 'Requests Sent', value: stats.contact_requests_sent, icon: '📧' },
    { label: 'Opportunities', value: stats.opportunities_posted, icon: '🎯' },
    { label: 'Unread Messages', value: stats.unread_messages, icon: '💬' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <h1 className="text-4xl font-bold text-gold">SCOUT DASHBOARD</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card text-center"
          >
            <p className="text-4xl mb-2">{card.icon}</p>
            <p className="text-3xl font-bold text-gold">{card.value}</p>
            <p className="text-gray-400 text-sm mt-2">{card.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gold mb-6">Quick Actions</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <button className="btn-primary">
            🔍 Discover Artists
          </button>
          <button className="btn-primary">
            📝 Post Opportunity
          </button>
          <button className="btn-secondary">
            ♥ View Shortlist
          </button>
          <button className="btn-secondary">
            💬 Messages
          </button>
        </div>
      </div>
    </motion.div>
  );
}
