import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import axios from 'axios';
import { motion } from 'framer-motion';

type AccountType = 'artist' | 'scout' | null;

export default function Register() {
  const router = useRouter();
  const [accountType, setAccountType] = useState<AccountType>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`,
        { email, password, account_type: accountType }
      );
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      router.push(accountType === 'artist' ? '/artist/setup' : '/scout/setup');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  if (!accountType) {
    return (
      <>
        <Head>
          <title>Register - Artist Scout</title>
        </Head>

        <div className="min-h-screen bg-black flex items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full max-w-2xl"
          >
            <h1 className="text-5xl font-bold text-gold text-center mb-4">Choose Account Type</h1>
            <p className="text-center text-gray-400 mb-12">What brings you to Artist Scout?</p>

            <div className="grid md:grid-cols-2 gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setAccountType('artist')}
                className="card bg-gradient-to-br from-gold/20 to-transparent border-gold hover:border-white transition p-8 text-center"
              >
                <div className="text-6xl mb-4">🎤</div>
                <h2 className="text-2xl font-bold text-gold mb-3">REGISTER AS ARTIST</h2>
                <p className="text-gray-300 mb-6">Showcase your talent and connect with industry professionals</p>
                <ul className="text-sm text-gray-400 text-left space-y-2">
                  <li>✓ Singers & Vocalists</li>
                  <li>✓ Rappers & Beatmakers</li>
                  <li>✓ Producers & Songwriters</li>
                  <li>✓ Musicians & DJs</li>
                </ul>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setAccountType('scout')}
                className="card bg-gradient-to-br from-silver/20 to-transparent border-silver hover:border-white transition p-8 text-center"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h2 className="text-2xl font-bold text-silver mb-3">REGISTER AS SCOUT</h2>
                <p className="text-gray-300 mb-6">Discover and connect with emerging talent</p>
                <ul className="text-sm text-gray-400 text-left space-y-2">
                  <li>✓ A&R Representatives</li>
                  <li>✓ Music Managers</li>
                  <li>✓ Record Labels</li>
                  <li>✓ Industry Professionals</li>
                </ul>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Register as {accountType === 'artist' ? 'Artist' : 'Scout'} - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md card"
        >
          <button
            onClick={() => setAccountType(null)}
            className="text-gold mb-4 hover:text-yellow-500 font-semibold text-sm"
          >
            ← Back
          </button>

          <h1 className="text-4xl font-bold text-gold mb-2 text-center">ARTIST SCOUT</h1>
          <p className="text-center text-gray-400 mb-8">
            Register as {accountType === 'artist' ? 'Artist' : 'Scout'}
          </p>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-white mb-2">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:border-gold focus:outline-none"
                placeholder="••••••••"
                required
              />
            </div>

            {error && <div className="text-red-500 text-sm">{error}</div>}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? 'Creating account...' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <p className="text-center text-gray-400 mt-6">
            Already have an account?{' '}
            <Link href="/login" className="text-gold hover:text-yellow-500 font-semibold">
              Log in
            </Link>
          </p>
        </motion.div>
      </div>
    </>
  );
}
