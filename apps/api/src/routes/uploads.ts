import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const uploadRoutes: Router = express.Router();

uploadRoutes.post('/music', async (req: Request, res: Response) => {
  try {
    const { artist_id, title, description, file_url, genre, type } = req.body;
    const subResult = await query(
      `SELECT * FROM subscriptions WHERE user_id = (SELECT user_id FROM artists WHERE id = $1) AND status = 'active' AND plan_type = 'artist_pro'`,
      [artist_id]
    );
    if (subResult.rows.length === 0) {
      res.status(403).json({ error: 'Active Artist Pro subscription required' });
      return;
    }
    const result = await query(
      `INSERT INTO music (artist_id, title, description, file_url, genre, type, is_published) VALUES ($1, $2, $3, $4, $5, $6, true) RETURNING *`,
      [artist_id, title, description, file_url, genre, type]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

uploadRoutes.post('/video', async (req: Request, res: Response) => {
  try {
    const { artist_id, title, description, file_url, type } = req.body;
    const subResult = await query(
      `SELECT * FROM subscriptions WHERE user_id = (SELECT user_id FROM artists WHERE id = $1) AND status = 'active' AND plan_type = 'artist_pro'`,
      [artist_id]
    );
    if (subResult.rows.length === 0) {
      res.status(403).json({ error: 'Active Artist Pro subscription required' });
      return;
    }
    const result = await query(
      `INSERT INTO videos (artist_id, title, description, file_url, type, is_published) VALUES ($1, $2, $3, $4, $5, true) RETURNING *`,
      [artist_id, title, description, file_url, type]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
});
