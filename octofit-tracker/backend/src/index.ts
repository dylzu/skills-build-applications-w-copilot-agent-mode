import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import './config/database';

const app = express();
const port = Number(process.env.PORT) || 8000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.listen(port, () => {
  console.log(`Octofit backend listening on port ${port}`);
});
