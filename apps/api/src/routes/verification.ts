import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const verificationRoutes: Router = express.Router();

// Get pending artists for verification
verificationRoutes.get('/pending-artists', async (req: Request, res: Response) => {
  try {
    const result = await query(
      `SELECT a.*, u.email, u.verification_status FROM artists a JOIN users u ON a.user_id = u.id WHERE u.verification_status = 'pending' ORDER BY a.created_at DESC`
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch pending artists' });
  }
});

// Get pending scouts for verification
verificationRoutes.get('/pending-scouts', async (req: Request, res: Response) => {
  try {
    const result = await query(
      `SELECT s.*, u.email, u.verification_status FROM scouts s JOIN users u ON s.user_id = u.id WHERE u.verification_status = 'pending' ORDER BY s.created_at DESC`
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch pending scouts' });
  }
});

// Verify artist
verificationRoutes.post('/artist/:artistId', async (req: Request, res: Response) => {
  try {
    const { artistId } = req.params;
    const { status } = req.body;

    const result = await query(
      `UPDATE users SET verification_status = $1 WHERE id = (SELECT user_id FROM artists WHERE id = $2) RETURNING *`,
      [status, artistId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to verify artist' });
  }
});

// Verify scout
verificationRoutes.post('/scout/:scoutId', async (req: Request, res: Response) => {
  try {
    const { scoutId } = req.params;
    const { status } = req.body;

    const result = await query(
      `UPDATE users SET verification_status = $1 WHERE id = (SELECT user_id FROM scouts WHERE id = $2) RETURNING *`,
      [status, scoutId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to verify scout' });
  }
});

// Add talent evaluation
verificationRoutes.post('/evaluate', async (req: Request, res: Response) => {
  try {
    const { artist_id, evaluated_by_user_id, vocal_ability, rap_ability, musical_ability, songwriting, production, performance, originality, creativity, consistency, professionalism, feedback } = req.body;

    const overall_score = Math.round(
      (vocal_ability + rap_ability + musical_ability + songwriting + production + performance + originality + creativity + consistency + professionalism) / 10
    );

    const result = await query(
      `INSERT INTO talent_evaluations (artist_id, evaluated_by_user_id, vocal_ability, rap_ability, musical_ability, songwriting, production, performance, originality, creativity, consistency, professionalism, overall_score, feedback) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14) RETURNING *`,
      [artist_id, evaluated_by_user_id, vocal_ability, rap_ability, musical_ability, songwriting, production, performance, originality, creativity, consistency, professionalism, overall_score, feedback]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create evaluation' });
  }
});
