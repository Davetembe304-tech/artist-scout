import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const messagingRoutes: Router = express.Router();

// Send message
messagingRoutes.post('/send', async (req: Request, res: Response) => {
  try {
    const { sender_id, receiver_id, content } = req.body;

    // Verify sender has subscription if sending to artist
    const senderResult = await query('SELECT account_type FROM users WHERE id = $1', [sender_id]);
    const sender = senderResult.rows[0];

    if (sender.account_type === 'scout') {
      const subResult = await query(
        `SELECT * FROM subscriptions WHERE user_id = $1 AND status = 'active' AND plan_type = 'scout_pro'`,
        [sender_id]
      );
      if (subResult.rows.length === 0) {
        res.status(403).json({ error: 'Scout Pro subscription required to message' });
        return;
      }
    }

    const result = await query(
      `INSERT INTO messages (sender_id, receiver_id, content) VALUES ($1, $2, $3) RETURNING *`,
      [sender_id, receiver_id, content]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// Get conversation
messagingRoutes.get('/conversation/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { otherId } = req.query;

    const result = await query(
      `SELECT * FROM messages WHERE (sender_id = $1 AND receiver_id = $2) OR (sender_id = $2 AND receiver_id = $1) ORDER BY created_at ASC`,
      [userId, otherId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch conversation' });
  }
});

// Mark as read
messagingRoutes.put('/read/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await query(
      `UPDATE messages SET is_read = true WHERE id = $1 RETURNING *`,
      [id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update message' });
  }
});

// Get unread count
messagingRoutes.get('/unread/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const result = await query(
      `SELECT COUNT(*) as unread_count FROM messages WHERE receiver_id = $1 AND is_read = false`,
      [userId]
    );

    res.json({ unread_count: result.rows[0].unread_count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch unread count' });
  }
});
