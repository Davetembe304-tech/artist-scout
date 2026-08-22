import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const contactRoutes: Router = express.Router();

// Send contact request
contactRoutes.post('/request', async (req: Request, res: Response) => {
  try {
    const { scout_id, artist_id, message } = req.body;

    // Verify scout has subscription
    const subResult = await query(
      `SELECT * FROM subscriptions WHERE user_id = (SELECT user_id FROM scouts WHERE id = $1) AND status = 'active' AND plan_type = 'scout_pro'`,
      [scout_id]
    );

    if (subResult.rows.length === 0) {
      res.status(403).json({ error: 'Scout Pro subscription required' });
      return;
    }

    const result = await query(
      `INSERT INTO contact_requests (scout_id, artist_id, message) VALUES ($1, $2, $3) RETURNING *`,
      [scout_id, artist_id, message]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send contact request' });
  }
});

// Get contact requests for artist
contactRoutes.get('/artist/:artistId', async (req: Request, res: Response) => {
  try {
    const { artistId } = req.params;

    const result = await query(
      `SELECT cr.*, s.professional_name, s.company_name, u.email FROM contact_requests cr JOIN scouts s ON cr.scout_id = s.id JOIN users u ON s.user_id = u.id WHERE cr.artist_id = $1 ORDER BY cr.created_at DESC`,
      [artistId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch contact requests' });
  }
});

// Accept contact request
contactRoutes.put('/:requestId/accept', async (req: Request, res: Response) => {
  try {
    const { requestId } = req.params;

    const result = await query(
      `UPDATE contact_requests SET status = 'accepted', updated_at = NOW() WHERE id = $1 RETURNING *`,
      [requestId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to accept request' });
  }
});

// Decline contact request
contactRoutes.put('/:requestId/decline', async (req: Request, res: Response) => {
  try {
    const { requestId } = req.params;

    const result = await query(
      `UPDATE contact_requests SET status = 'declined', updated_at = NOW() WHERE id = $1 RETURNING *`,
      [requestId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to decline request' });
  }
});
