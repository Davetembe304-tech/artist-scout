import { useState, useEffect } from 'react';
import Head from 'next/head';
import axios from 'axios';
import { motion } from 'framer-motion';

interface Notification {
  id: string;
  type: 'message' | 'contact_request' | 'application' | 'verification';
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
  action_url?: string;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const user = localStorage.getItem('user');
      if (!user) return;

      const userData = JSON.parse(user);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/notifications/${userData.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setNotifications(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Failed to fetch notifications', err);
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await axios.put(
        `${process.env.NEXT_PUBLIC_API_URL}/api/notifications/${notificationId}/read`,
        {},
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      fetchNotifications();
    } catch (err) {
      console.error('Failed to mark as read', err);
    }
  };

  if (loading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <>
      <Head>
        <title>Notifications - Artist Scout</title>
      </Head>

      <div className="min-h-screen bg-black text-white p-8">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold text-gold mb-8">NOTIFICATIONS</h1>

          {notifications.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-400 text-lg">No notifications</p>
            </div>
          ) : (
            <div className="space-y-4">
              {notifications.map((notif) => (
                <motion.div
                  key={notif.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`card cursor-pointer transition ${
                    !notif.is_read ? 'border-l-4 border-gold' : ''
                  }`}
                  onClick={() => handleMarkAsRead(notif.id)}
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gold mb-1">{notif.title}</h3>
                      <p className="text-gray-300 mb-2">{notif.message}</p>
                      <p className="text-sm text-gray-500">
                        {new Date(notif.created_at).toLocaleString()}
                      </p>
                    </div>
                    {!notif.is_read && (
                      <div className="w-3 h-3 bg-gold rounded-full mt-2"></div>
                    )}
                  </div>

                  {notif.action_url && (
                    <a href={notif.action_url} className="text-gold hover:underline text-sm mt-3 inline-block">
                      View →
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
