import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { SUBSCRIPTION_PRICES } from '@artist-scout/shared';

interface SubscriptionProps {
  userId: string;
  accountType: 'artist' | 'scout';
}

export default function SubscriptionManager({ userId, accountType }: SubscriptionProps) {
  const [subscription, setSubscription] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscription();
  }, [userId]);

  const fetchSubscription = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/subscription/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setSubscription(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch subscription', err);
      setLoading(false);
    }
  };

  const planType = accountType === 'artist' ? 'artist_pro' : 'scout_pro';
  const price = SUBSCRIPTION_PRICES[planType as keyof typeof SUBSCRIPTION_PRICES];
  const planName = accountType === 'artist' ? 'Artist Pro' : 'Scout Pro';

  const handleSubscribe = async () => {
    // Integration with Stripe/Payfast would go here
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/subscribe`,
        {
          user_id: userId,
          plan_type: planType,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setSubscription(response.data);
    } catch (err) {
      console.error('Subscription failed', err);
    }
  };

  const handleCancel = async () => {
    if (!subscription) return;
    try {
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_URL}/api/payments/cancel/${subscription.id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      fetchSubscription();
    } catch (err) {
      console.error('Cancellation failed', err);
    }
  };

  if (loading) {
    return <div className="text-center py-8">Loading subscription...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card max-w-md"
    >
      <h2 className="text-2xl font-bold text-gold mb-6">{planName}</h2>

      <div className="mb-6">
        <p className="text-4xl font-bold text-gold mb-2">R{price}</p>
        <p className="text-gray-400">/month</p>
      </div>

      <div className="mb-6">
        <div className="text-sm text-gray-300">
          <p className="mb-2">
            <strong>Status:</strong>{' '}
            <span className={subscription?.status === 'active' ? 'text-green-500' : 'text-red-500'}>
              {subscription?.status?.toUpperCase()}
            </span>
          </p>
          {subscription?.renews_at && (
            <p className="mb-2">
              <strong>Renews:</strong>{' '}
              {new Date(subscription.renews_at).toLocaleDateString()}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {subscription?.status === 'active' ? (
          <button onClick={handleCancel} className="btn-secondary w-full">
            Cancel Subscription
          </button>
        ) : (
          <button onClick={handleSubscribe} className="btn-primary w-full">
            Subscribe Now
          </button>
        )}
      </div>
    </motion.div>
  );
}
