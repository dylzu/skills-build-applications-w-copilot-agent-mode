import { Router } from 'express';
import Leaderboard from '../models/Leaderboard';

const leaderboardRouter = Router();

leaderboardRouter.get('/', async (_req, res) => {
  try {
    const items = await Leaderboard.find()
      .sort({ weekStart: -1, rank: 1 })
      .populate('user', 'name email')
      .populate('team', 'name city')
      .lean();

    res.json({
      resource: 'leaderboard',
      count: items.length,
      items,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch leaderboard',
      error,
    });
  }
});

export default leaderboardRouter;
