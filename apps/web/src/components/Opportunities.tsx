import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface Opportunity {
  id: string;
  title: string;
  description: string;
  type: string;
  location?: string;
  deadline?: string;
  professional_name: string;
  company_name?: string;
}

interface OpportunitiesProps {
  artistId?: string;
  scoutId?: string;
}

export default function Opportunities({ artistId, scoutId }: OpportunitiesProps) {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOpportunities();
  }, [artistId, scoutId]);

  const fetchOpportunities = async () => {
    try {
      const url = scoutId
        ? `${process.env.NEXT_PUBLIC_API_URL}/api/opportunities/scout/${scoutId}`
        : `${process.env.NEXT_PUBLIC_API_URL}/api/opportunities`;

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      });
      setOpportunities(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch opportunities', err);
      setLoading(false);
    }
  };

  const handleApply = async (opportunityId: string) => {
    if (!artistId) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/opportunities/${opportunityId}/apply`,
        { artist_id: artistId },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      alert('Application submitted!');
    } catch (err) {
      console.error('Application failed', err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading opportunities...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">
        {scoutId ? 'Your Opportunities' : 'Available Opportunities'}
      </h2>

      {opportunities.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No opportunities available</p>
      ) : (
        opportunities.map((opp) => (
          <motion.div
            key={opp.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            <h3 className="text-xl font-bold text-gold mb-2">{opp.title}</h3>
            <p className="text-sm text-gray-400 mb-2">
              {opp.professional_name} {opp.company_name && `• ${opp.company_name}`}
            </p>
            <p className="text-gray-300 mb-4">{opp.description}</p>

            <div className="flex justify-between items-center text-sm text-gray-400 mb-4">
              <span>{opp.type}</span>
              {opp.location && <span>{opp.location}</span>}
              {opp.deadline && <span>Deadline: {new Date(opp.deadline).toLocaleDateString()}</span>}
            </div>

            {artistId && !scoutId && (
              <button
                onClick={() => handleApply(opp.id)}
                className="btn-primary w-full"
              >
                Apply Now
              </button>
            )}
          </motion.div>
        ))
      )}
    </motion.div>
  );
}
