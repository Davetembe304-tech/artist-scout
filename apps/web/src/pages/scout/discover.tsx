import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import DiscoveryFeed from '@/components/DiscoveryFeed';

export default function DiscoverPage() {
  const router = useRouter();
  const [scoutId, setScoutId] = useState<string | null>(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      if (userData.account_type !== 'scout') {
        router.push('/');
      }
      setScoutId(userData.id);
    } else {
      router.push('/login');
    }
  }, []);

  if (!scoutId) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Discover Artists - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-4xl mx-auto">
          <DiscoveryFeed scoutId={scoutId} />
        </div>
      </div>
    </>
  );
}
