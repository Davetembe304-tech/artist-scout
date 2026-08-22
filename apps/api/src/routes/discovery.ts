import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const discoveryRoutes: Router = express.Router();

discoveryRoutes.get('/feed', async (req: Request, res: Response) => {
  try {
    const { limit = 20, offset = 0, genre } = req.query;
    let whereClause = 'WHERE m.is_published = true';
    const params: any[] = [];
    if (genre) {
      whereClause += ` AND (m.genre = $${params.length + 1} OR a.primary_genre = $${params.length + 1})`;
      params.push(genre);
    }
    const result = await query(
      `SELECT m.*, a.id as artist_id, a.stage_name, a.country, a.city, a.primary_genre, u.verification_status FROM music m JOIN artists a ON m.artist_id = a.id JOIN users u ON a.user_id = u.id ${whereClause} ORDER BY m.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch feed' });
  }
});

discoveryRoutes.get('/search', async (req: Request, res: Response) => {
  try {
    const { q, genre, country, city } = req.query;
    let whereClause = 'WHERE u.verification_status = \'VERIFIED_ARTIST\'';
    const params: any[] = [];
    if (q) {
      whereClause += ` AND (a.stage_name ILIKE $${params.length + 1} OR a.biography ILIKE $${params.length + 1})`;
      params.push(`%${q}%`);
    }
    if (genre) {
      whereClause += ` AND (a.primary_genre = $${params.length + 1} OR $${params.length + 1} = ANY(a.secondary_genres))`;
      params.push(genre);
    }
    if (country) {
      whereClause += ` AND a.country = $${params.length + 1}`;
      params.push(country);
    }
    if (city) {
      whereClause += ` AND a.city = $${params.length + 1}`;
      params.push(city);
    }
    const result = await query(
      `SELECT a.*, u.verification_status FROM artists a JOIN users u ON a.user_id = u.id ${whereClause} ORDER BY a.created_at DESC`,
      params
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Search failed' });
  }
});
