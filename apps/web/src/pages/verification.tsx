import { useEffect, useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import axios from 'axios';
import VerificationUpload from '@/components/VerificationUpload';

export default function VerificationPage() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [accountType, setAccountType] = useState<'artist' | 'scout' | null>(null);
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem('user');
    if (user) {
      const userData = JSON.parse(user);
      setUserId(userData.id);
      setAccountType(userData.account_type);
    } else {
      router.push('/login');
    }
  }, []);

  const handleVerified = () => {
    setIsVerified(true);
    setTimeout(() => {
      router.push(accountType === 'artist' ? '/artist/dashboard' : '/scout/dashboard');
    }, 2000);
  };

  if (!userId || !accountType) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Identity Verification - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-2xl mx-auto">
          {isVerified ? (
            <div className="card text-center py-12">
              <p className="text-2xl font-bold text-gold mb-2">✓ Verification Submitted!</p>
              <p className="text-gray-400">Redirecting to dashboard...</p>
            </div>
          ) : (
            <VerificationUpload
              userId={userId}
              accountType={accountType}
              onVerified={handleVerified}
            />
          )}
        </div>
      </div>
    </>
  );
}
