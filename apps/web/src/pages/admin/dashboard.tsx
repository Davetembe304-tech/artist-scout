import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';

interface DashboardStats {
  total_artists: number;
  paid_artists: number;
  total_scouts: number;
  paid_scouts: number;
  monthly_revenue: number;
  new_registrations: number;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/admin/stats`,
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

  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Admin Dashboard - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-gold mb-8">ADMIN DASHBOARD</h1>

          {/* Stats Overview */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="card">
              <p className="text-gray-400 mb-2">Total Artists</p>
              <p className="text-4xl font-bold text-gold">{stats?.total_artists}</p>
              <p className="text-sm text-gray-500 mt-2">Paid: {stats?.paid_artists}</p>
            </div>

            <div className="card">
              <p className="text-gray-400 mb-2">Total Scouts</p>
              <p className="text-4xl font-bold text-gold">{stats?.total_scouts}</p>
              <p className="text-sm text-gray-500 mt-2">Paid: {stats?.paid_scouts}</p>
            </div>

            <div className="card">
              <p className="text-gray-400 mb-2">Monthly Revenue</p>
              <p className="text-4xl font-bold text-gold">R{stats?.monthly_revenue}</p>
              <p className="text-sm text-gray-500 mt-2">Last 30 days</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-4 mb-8 border-b border-gray-800">
            {['overview', 'artists', 'scouts', 'reports'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 font-semibold transition ${
                  activeTab === tab
                    ? 'text-gold border-b-2 border-gold'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="card">
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold text-gold mb-4">Platform Overview</h2>
                <div className="space-y-2 text-gray-300">
                  <p>✓ Total Artists: {stats?.total_artists}</p>
                  <p>✓ Paid Artists: {stats?.paid_artists}</p>
                  <p>✓ Total Scouts: {stats?.total_scouts}</p>
                  <p>✓ Paid Scouts: {stats?.paid_scouts}</p>
                  <p>✓ Monthly Revenue: R{stats?.monthly_revenue}</p>
                  <p>✓ New Registrations (30d): {stats?.new_registrations}</p>
                </div>
              </div>
            )}

            {activeTab === 'artists' && (
              <div>
                <h2 className="text-2xl font-bold text-gold mb-4">Manage Artists</h2>
                <p className="text-gray-400">Artist verification and management tools coming soon...</p>
              </div>
            )}

            {activeTab === 'scouts' && (
              <div>
                <h2 className="text-2xl font-bold text-gold mb-4">Manage Scouts</h2>
                <p className="text-gray-400">Scout verification and management tools coming soon...</p>
              </div>
            )}

            {activeTab === 'reports' && (
              <div>
                <h2 className="text-2xl font-bold text-gold mb-4">Content Reports</h2>
                <p className="text-gray-400">Report management tools coming soon...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
