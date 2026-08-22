import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Welcome() {
  return (
    <>
      <Head>
        <title>Artist Scout - Connecting Talent. Creating Opportunities.</title>
        <meta name="description" content="Professional Music Discovery & Scouting Platform" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen bg-black text-white">
        {/* Hero Section */}
        <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-black via-dark-gray to-black px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-2xl"
          >
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-8"
            >
              <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-gold to-silver rounded-full flex items-center justify-center">
                <span className="text-5xl font-bold text-black">🎤</span>
              </div>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-6xl md:text-7xl font-black mb-4 text-white"
            >
              ARTIST<span className="text-gold"> SCOUT</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl md:text-3xl text-silver mb-2 font-semibold"
            >
              Connecting Talent. Creating Opportunities.
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="text-lg text-gray-400 mb-12"
            >
              The professional music discovery platform. <span className="text-gold">Talent First.</span>
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link href="/login">
                <button className="btn-primary w-full sm:w-auto">
                  LOG IN
                </button>
              </Link>
              <Link href="/register">
                <button className="btn-secondary w-full sm:w-auto">
                  REGISTER
                </button>
              </Link>
              <Link href="/explore">
                <button className="btn-ghost w-full sm:w-auto">
                  EXPLORE
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Features Section */}
        <section className="py-20 px-4 bg-dark-gray">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-center mb-16 text-gold">Why Artist Scout?</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Talent First',
                  description: 'Genuine talent matters. Discover artists based on ability, not just followers.',
                  icon: '⭐'
                },
                {
                  title: 'For Artists',
                  description: 'Build your portfolio, upload your music, and connect with industry professionals.',
                  icon: '🎵'
                },
                {
                  title: 'For Scouts',
                  description: 'Discover emerging talent with advanced tools designed for professional scouting.',
                  icon: '🔍'
                }
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  className="card text-center"
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-2xl font-bold mb-3 text-gold">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
