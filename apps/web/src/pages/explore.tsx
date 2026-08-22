import Head from 'next/head';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

interface DiscoveryItem {
  id: string;
  stage_name: string;
  primary_genre: string;
  country: string;
  city: string;
  verification_status: string;
}

export default function Explore() {
  const [items, setItems] = useState<DiscoveryItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch public discover feed
    setLoading(false);
  }, []);

  const handleSwipeUp = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleSwipeDown = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <>
      <Head>
        <title>Explore - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-4xl font-bold text-gold mb-8 text-center">EXPLORE ARTIST SCOUT</h1>
        <p className="text-gray-400 text-center max-w-md mb-12">
          Discover emerging talent on Artist Scout. Create an account to unlock full features.
        </p>

        <div className="card max-w-md w-full text-center p-12">
          <div className="text-6xl mb-6">🎵</div>
          <h2 className="text-2xl font-bold text-gold mb-4">Guest Mode</h2>
          <p className="text-gray-300 mb-8">
            Browse publicly available artist content. Register to unlock uploading, messaging, and scouting tools.
          </p>
          <div className="flex flex-col gap-4">
            <a href="/register" className="btn-primary block">
              REGISTER
            </a>
            <a href="/login" className="btn-secondary block">
              LOG IN
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
