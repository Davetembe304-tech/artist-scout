import express, { Router, Request, Response } from 'express';
import { query } from '../database';

export const opportunitiesRoutes: Router = express.Router();

// Create opportunity
opportunitiesRoutes.post('/', async (req: Request, res: Response) => {
  try {
    const { scout_id, title, description, type, location, deadline } = req.body;

    // Verify scout has subscription
    const subResult = await query(
      `SELECT * FROM subscriptions WHERE user_id = (SELECT user_id FROM scouts WHERE id = $1) AND status = 'active' AND plan_type = 'scout_pro'`,
      [scout_id]
    );

    if (subResult.rows.length === 0) {
      res.status(403).json({ error: 'Scout Pro subscription required to post opportunities' });
      return;
    }

    const result = await query(
      `INSERT INTO opportunities (scout_id, title, description, type, location, deadline) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [scout_id, title, description, type, location, deadline]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create opportunity' });
  }
});

// Get opportunities
opportunitiesRoutes.get('/', async (req: Request, res: Response) => {
  try {
    const { limit = 20, offset = 0, type } = req.query;

    let whereClause = 'WHERE is_active = true';
    const params: any[] = [];

    if (type) {
      whereClause += ` AND type = $${params.length + 1}`;
      params.push(type);
    }

    const result = await query(
      `SELECT o.*, s.professional_name, s.company_name FROM opportunities o JOIN scouts s ON o.scout_id = s.id ${whereClause} ORDER BY o.created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
      [...params, limit, offset]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch opportunities' });
  }
});

// Get scout's opportunities
opportunitiesRoutes.get('/scout/:scoutId', async (req: Request, res: Response) => {
  try {
    const { scoutId } = req.params;

    const result = await query(
      `SELECT * FROM opportunities WHERE scout_id = $1 ORDER BY created_at DESC`,
      [scoutId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch opportunities' });
  }
});

// Apply for opportunity
opportunitiesRoutes.post('/:opportunityId/apply', async (req: Request, res: Response) => {
  try {
    const { opportunityId } = req.params;
    const { artist_id } = req.body;

    // Check if already applied
    const existingResult = await query(
      `SELECT * FROM applications WHERE opportunity_id = $1 AND artist_id = $2`,
      [opportunityId, artist_id]
    );

    if (existingResult.rows.length > 0) {
      res.status(409).json({ error: 'Already applied to this opportunity' });
      return;
    }

    const result = await query(
      `INSERT INTO applications (opportunity_id, artist_id) VALUES ($1, $2) RETURNING *`,
      [opportunityId, artist_id]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Application failed' });
  }
});

// Get applications for opportunity
opportunitiesRoutes.get('/:opportunityId/applications', async (req: Request, res: Response) => {
  try {
    const { opportunityId } = req.params;

    const result = await query(
      `SELECT a.*, ar.stage_name, ar.primary_genre FROM applications a JOIN artists ar ON a.artist_id = ar.id WHERE a.opportunity_id = $1 ORDER BY a.created_at DESC`,
      [opportunityId]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch applications' });
  }
});

// Update application status
opportunitiesRoutes.put('/applications/:applicationId', async (req: Request, res: Response) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    const result = await query(
      `UPDATE applications SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
      [status, applicationId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update application' });
  }
});
