import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeDatabase } from './database';
import { authRoutes } from './routes/auth';
import { artistRoutes } from './routes/artists';
import { scoutRoutes } from './routes/scouts';
import { uploadRoutes } from './routes/uploads';
import { discoveryRoutes } from './routes/discovery';
import { adminRoutes } from './routes/admin';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3001;

app.use(cors({
  origin: process.env.APP_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.use('/api/auth', authRoutes);
app.use('/api/artists', artistRoutes);
app.use('/api/scouts', scoutRoutes);
app.use('/api/uploads', uploadRoutes);
app.use('/api/discovery', discoveryRoutes);
app.use('/api/admin', adminRoutes);

app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err: any, req: Request, res: Response) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

initializeDatabase().then(() => {
  app.listen(port, () => {
    console.log(`✅ Artist Scout API running on port ${port}`);
    console.log(`🎤 TALENT FIRST. CONNECTING TALENT. CREATING OPPORTUNITIES.`);
  });
}).catch(err => {
  console.error('Failed to initialize database:', err);
  process.exit(1);
});

export default app;
