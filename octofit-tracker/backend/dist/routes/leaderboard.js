"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Leaderboard_1 = __importDefault(require("../models/Leaderboard"));
const leaderboardRouter = (0, express_1.Router)();
leaderboardRouter.get('/', async (_req, res) => {
    try {
        const items = await Leaderboard_1.default.find()
            .sort({ weekStart: -1, rank: 1 })
            .populate('user', 'name email')
            .populate('team', 'name city')
            .lean();
        res.json({
            resource: 'leaderboard',
            count: items.length,
            items,
        });
    }
    catch (error) {
        res.status(500).json({
            message: 'Failed to fetch leaderboard',
            error,
        });
    }
});
exports.default = leaderboardRouter;
