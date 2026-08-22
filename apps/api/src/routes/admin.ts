import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const adminRoutes: Router = express.Router();

adminRoutes.get('/stats', async (req: Request, res: Response) => {
  try {
    const stats = await query(`SELECT (SELECT COUNT(*) FROM artists) as total_artists, (SELECT COUNT(*) FROM artists WHERE user_id IN (SELECT user_id FROM subscriptions WHERE status = 'active' AND plan_type = 'artist_pro')) as paid_artists, (SELECT COUNT(*) FROM scouts) as total_scouts, (SELECT COUNT(*) FROM scouts WHERE user_id IN (SELECT user_id FROM subscriptions WHERE status = 'active' AND plan_type = 'scout_pro')) as paid_scouts, (SELECT COALESCE(SUM(price), 0) FROM subscriptions WHERE status = 'active') as monthly_revenue, (SELECT COUNT(*) FROM users WHERE created_at > NOW() - INTERVAL '30 days') as new_registrations`);
    res.json(stats.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

adminRoutes.post('/verify-artist/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const result = await query(
      `UPDATE users SET verification_status = $1 WHERE id = (SELECT user_id FROM artists WHERE id = $2) RETURNING *`,
      [status, id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Verification failed' });
  }
});

adminRoutes.get('/reports', async (req: Request, res: Response) => {
  try {
    const result = await query(`SELECT * FROM reports WHERE status = 'open' ORDER BY created_at DESC`);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});
