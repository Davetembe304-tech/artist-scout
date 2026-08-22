import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import Opportunities from '@/components/Opportunities';

export default function OpportunitiesPage() {
  const router = useRouter();
  const [artistId, setArtistId] = useState<string | null>(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setArtistId(userData.id);
    } else {
      router.push('/login');
    }
  }, []);

  if (!artistId) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Opportunities - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-6xl mx-auto">
          <Opportunities artistId={artistId} />
        </div>
      </div>
    </>
  );
}
