import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const scoutRoutes: Router = express.Router();

scoutRoutes.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await query('SELECT * FROM scouts WHERE id = $1', [id]);
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Scout not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch scout' });
  }
});

scoutRoutes.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const fields = Object.keys(updates).map((key, i) => `${key} = $${i + 1}`).join(', ');
    const values = Object.values(updates);
    values.push(id);
    const result = await query(
      `UPDATE scouts SET ${fields}, updated_at = NOW() WHERE id = $${values.length} RETURNING *`,
      values
    );
    if (result.rows.length === 0) {
      res.status(404).json({ error: 'Scout not found' });
      return;
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update scout' });
  }
});

scoutRoutes.get('/:id/shortlist', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const result = await query(
      `SELECT s.*, a.* FROM shortlists s JOIN artists a ON s.artist_id = a.id WHERE s.scout_id = $1`,
      [id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch shortlist' });
  }
});
