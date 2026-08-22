import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const reportRoutes: Router = express.Router();

// Create report
reportRoutes.post('/', async (req: Request, res: Response) => {
  try {
    const { reported_by_user_id, reported_user_id, reported_content_type, reported_content_id, reason, description } = req.body;

    const result = await query(
      `INSERT INTO reports (reported_by_user_id, reported_user_id, reported_content_type, reported_content_id, reason, description) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [reported_by_user_id, reported_user_id, reported_content_type, reported_content_id, reason, description]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create report' });
  }
});

// Get reports (admin only)
reportRoutes.get('/', async (req: Request, res: Response) => {
  try {
    const { status = 'open' } = req.query;

    const result = await query(
      `SELECT * FROM reports WHERE status = $1 ORDER BY created_at DESC`,
      [status]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reports' });
  }
});

// Update report status
reportRoutes.put('/:reportId', async (req: Request, res: Response) => {
  try {
    const { reportId } = req.params;
    const { status } = req.body;

    const result = await query(
      `UPDATE reports SET status = $1, resolved_at = NOW() WHERE id = $2 RETURNING *`,
      [status, reportId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update report' });
  }
});
