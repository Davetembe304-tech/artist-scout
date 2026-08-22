import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const paymentRoutes: Router = express.Router();

// Create subscription
paymentRoutes.post('/subscribe', async (req: Request, res: Response) => {
  try {
    const { user_id, plan_type, stripe_subscription_id } = req.body;

    // Check existing active subscription
    const existingResult = await query(
      `SELECT * FROM subscriptions WHERE user_id = $1 AND status = 'active'`,
      [user_id]
    );

    if (existingResult.rows.length > 0) {
      res.status(409).json({ error: 'User already has active subscription' });
      return;
    }

    const price = plan_type === 'artist_pro' ? 50 : 100;
    const renews_at = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days

    const result = await query(
      `INSERT INTO subscriptions (user_id, plan_type, price, stripe_subscription_id, renews_at) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [user_id, plan_type, price, stripe_subscription_id, renews_at]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Subscription creation failed' });
  }
});

// Get subscription
paymentRoutes.get('/subscription/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const result = await query(
      `SELECT * FROM subscriptions WHERE user_id = $1 ORDER BY created_at DESC LIMIT 1`,
      [userId]
    );

    res.json(result.rows[0] || null);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch subscription' });
  }
});

// Cancel subscription
paymentRoutes.post('/cancel/:subscriptionId', async (req: Request, res: Response) => {
  try {
    const { subscriptionId } = req.params;

    const result = await query(
      `UPDATE subscriptions SET status = 'cancelled', cancelled_at = NOW() WHERE id = $1 RETURNING *`,
      [subscriptionId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Cancellation failed' });
  }
});

// Renew subscription
paymentRoutes.post('/renew/:subscriptionId', async (req: Request, res: Response) => {
  try {
    const { subscriptionId } = req.params;

    const renews_at = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

    const result = await query(
      `UPDATE subscriptions SET status = 'active', renews_at = $1, cancelled_at = NULL WHERE id = $2 RETURNING *`,
      [renews_at, subscriptionId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Renewal failed' });
  }
});
