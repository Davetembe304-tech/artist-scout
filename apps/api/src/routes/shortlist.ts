import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const shortlistRoutes: Router = express.Router();

// Add to shortlist
shortlistRoutes.post('/add', async (req: Request, res: Response) => {
  try {
    const { scout_id, artist_id, folder_name } = req.body;

    const result = await query(
      `INSERT INTO shortlists (scout_id, artist_id, folder_name) VALUES ($1, $2, $3) ON CONFLICT (scout_id, artist_id) DO UPDATE SET folder_name = $3 RETURNING *`,
      [scout_id, artist_id, folder_name || 'Favorites']
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to add to shortlist' });
  }
});

// Get shortlist
shortlistRoutes.get('/:scoutId', async (req: Request, res: Response) => {
  try {
    const { scoutId } = req.params;
    const { folder_name } = req.query;

    let whereClause = 'WHERE s.scout_id = $1';
    const params: any[] = [scoutId];

    if (folder_name) {
      whereClause += ` AND s.folder_name = $2`;
      params.push(folder_name);
    }

    const result = await query(
      `SELECT s.*, a.stage_name, a.primary_genre, a.country FROM shortlists s JOIN artists a ON s.artist_id = a.id ${whereClause}`,
      params
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch shortlist' });
  }
});

// Remove from shortlist
shortlistRoutes.delete('/:scoutId/:artistId', async (req: Request, res: Response) => {
  try {
    const { scoutId, artistId } = req.params;

    const result = await query(
      `DELETE FROM shortlists WHERE scout_id = $1 AND artist_id = $2 RETURNING *`,
      [scoutId, artistId]
    );

    res.json({ deleted: result.rows.length > 0 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to remove from shortlist' });
  }
});
