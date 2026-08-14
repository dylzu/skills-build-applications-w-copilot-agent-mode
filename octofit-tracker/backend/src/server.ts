import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import './config/database';
import activitiesRouter from './routes/activities';
import leaderboardRouter from './routes/leaderboard';
import teamsRouter from './routes/teams';
import usersRouter from './routes/users';
import workoutsRouter from './routes/workouts';

export function getApiBaseUrl(): string {
  const codespaceName = process.env.CODESPACE_NAME;

  return codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
}

export function startServer(): void {
  const app = express();
  const port = Number(process.env.PORT) || 8000;

  app.use(cors());
  app.use(express.json());

  app.use('/api/users', usersRouter);
  app.use('/api/teams', teamsRouter);
  app.use('/api/activities', activitiesRouter);
  app.use('/api/leaderboard', leaderboardRouter);
  app.use('/api/workouts', workoutsRouter);

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', baseUrl: getApiBaseUrl() });
  });

  app.get('/api/config', (_req, res) => {
    res.json({
      baseUrl: getApiBaseUrl(),
    });
  });

  app.listen(port, () => {
    console.log(`Octofit backend listening on port ${port}`);
  });
}
