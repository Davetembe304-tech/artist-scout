import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';

interface User {
  id: string;
  email: string;
  account_type: 'artist' | 'scout';
}

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
    setLoading(false);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/');
  };

  if (loading) return <div className="min-h-screen bg-black"></div>;

  return (
    <>
      <Head>
        <title>Dashboard - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-12">
            <h1 className="text-4xl font-bold text-gold">DASHBOARD</h1>
            <button
              onClick={handleLogout}
              className="btn-secondary"
            >
              LOG OUT
            </button>
          </div>

          <div className="card mb-8">
            <h2 className="text-2xl font-bold text-gold mb-4">Welcome, {user?.email}</h2>
            <p className="text-gray-300">Account Type: <span className="text-gold font-semibold">{user?.account_type.toUpperCase()}</span></p>
          </div>

          {user?.account_type === 'artist' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Profile</h3>
                <button className="btn-primary w-full">Complete Artist Profile</button>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Uploads</h3>
                <button className="btn-primary w-full">Upload Music</button>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Opportunities</h3>
                <button className="btn-primary w-full">Browse Opportunities</button>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Subscription</h3>
                <button className="btn-primary w-full">Manage Subscription</button>
              </div>
            </div>
          )}

          {user?.account_type === 'scout' && (
            <div className="grid md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Discover</h3>
                <button className="btn-primary w-full">Explore Talent</button>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Shortlist</h3>
                <button className="btn-primary w-full">View Shortlist</button>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Messages</h3>
                <button className="btn-primary w-full">Messages</button>
              </div>
              <div className="card">
                <h3 className="text-xl font-bold text-gold mb-4">Opportunities</h3>
                <button className="btn-primary w-full">Post Opportunity</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
